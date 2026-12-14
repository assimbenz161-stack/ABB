const DB_NAME = 'abyssal_legends_art_db';
const DB_VERSION = 1;
const STORE_NAME = 'art_assets';

function openArtDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const LOCAL_ART_FALLBACK_KEY = 'abyssal_legends_art_cache_v1';

function readLocalFallback(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LOCAL_ART_FALLBACK_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writeLocalFallback(next: Record<string, string>): void {
  try {
    localStorage.setItem(LOCAL_ART_FALLBACK_KEY, JSON.stringify(next));
  } catch {
    // Ignore localStorage quota exceeded when large images are stored in IndexedDB
  }
}

export async function getCachedArt(key: string): Promise<string | null> {
  try {
    const db = await openArtDb();
    const idbVal = await new Promise<string | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    });
    if (idbVal) return idbVal;
  } catch {
    // Fall back to localStorage below
  }
  const local = readLocalFallback();
  return typeof local[key] === 'string' ? local[key] : null;
}

export async function setCachedArt(key: string, dataUrl: string): Promise<void> {
  const local = readLocalFallback();
  local[key] = dataUrl;
  writeLocalFallback(local);
  try {
    const db = await openArtDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(dataUrl, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IndexedDB errors when localStorage holds fallback
  }
}

export async function removeCachedArt(key: string): Promise<void> {
  const local = readLocalFallback();
  if (key in local) {
    delete local[key];
    writeLocalFallback(local);
  }
  try {
    const db = await openArtDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export async function getAllCachedArt(): Promise<Record<string, string>> {
  const local = readLocalFallback();
  try {
    const db = await openArtDb();
    const idbMap = await new Promise<Record<string, string>>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const result: Record<string, string> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          if (typeof cursor.key === 'string' && typeof cursor.value === 'string') {
            result[cursor.key] = cursor.value;
          }
          cursor.continue();
        } else {
          resolve(result);
        }
      };
      cursorReq.onerror = () => resolve({});
    });
    return { ...local, ...idbMap };
  } catch {
    return local;
  }
}

export async function requestGeneratedArt(
  prompt: string,
  aspectRatio: '1:1' | '16:9' | '3:4' = '1:1'
): Promise<string> {
  const res = await fetch('/api/generate-art', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, aspectRatio }),
  });

  const data = (await res.json()) as { imageDataUrl?: string; error?: string };
  if (!res.ok || !data.imageDataUrl) {
    throw new Error(data.error || 'Failed to generate AI artwork.');
  }
  return data.imageDataUrl;
}

/**
 * Rasterize any local, bundled, cached, or uploaded portrait URL into a PNG/JPEG
 * data URL (applying optional CSS filter & capping max dimension) so it can be
 * submitted to the server-side AI character removal endpoint.
 */
export async function rasterizeImageUrlToDataUrl(
  src: string,
  filter?: string,
  maxDim = 1024
): Promise<string> {
  if (!src) {
    throw new Error('No portrait artwork is currently loaded on this card.');
  }

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not read the current card portrait image.'));
    el.src = src;
  });

  const rawW = img.naturalWidth || img.width || 512;
  const rawH = img.naturalHeight || img.height || 512;
  const scale = Math.min(1, maxDim / Math.max(rawW, rawH));
  const targetW = Math.max(1, Math.round(rawW * scale));
  const targetH = Math.max(1, Math.round(rawH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable in this browser.');
  }

  if (filter && 'filter' in ctx) {
    ctx.filter = filter;
  }
  ctx.drawImage(img, 0, 0, targetW, targetH);

  // Use JPEG if the PNG data URL would be unusually large, preserving high visual quality.
  const pngUrl = canvas.toDataURL('image/png');
  if (pngUrl.length <= 4_500_000) {
    return pngUrl;
  }
  return canvas.toDataURL('image/jpeg', 0.92);
}

export class AiRequestError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'AiRequestError';
    this.status = status;
    this.code = code;
  }
}

export async function requestRemoveCharacterFromArt(
  imageDataUrl: string,
  options?: {
    cardName?: string;
    aspectRatio?: '1:1' | '16:9' | '3:4';
  }
): Promise<string> {
  const res = await fetch('/api/remove-character', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageDataUrl,
      cardName: options?.cardName,
      aspectRatio: options?.aspectRatio ?? '3:4',
    }),
  });

  const data = (await res.json()) as { imageDataUrl?: string; error?: string; code?: string };
  if (!res.ok || !data.imageDataUrl) {
    throw new AiRequestError(
      data.error || 'Failed to remove character using AI.',
      res.status,
      data.code
    );
  }
  return data.imageDataUrl;
}

export async function requestDetectCharacterMask(
  imageDataUrl: string,
  cardName?: string
): Promise<{
  polygons: Array<{ points: Array<{ x: number; y: number }> }>;
  subjectDescription?: string;
  modelUsed?: string;
}> {
  const res = await fetch('/api/detect-character-mask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageDataUrl, cardName }),
  });

  const data = (await res.json()) as {
    polygons?: Array<{ points: Array<{ x: number; y: number }> }>;
    subjectDescription?: string;
    modelUsed?: string;
    error?: string;
    code?: string;
  };
  if (!res.ok || !data.polygons || data.polygons.length === 0) {
    throw new AiRequestError(
      data.error || 'Failed to detect character outline with AI Vision.',
      res.status,
      data.code
    );
  }
  return {
    polygons: data.polygons,
    subjectDescription: data.subjectDescription,
    modelUsed: data.modelUsed,
  };
}


