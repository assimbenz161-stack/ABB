import React from 'react';
import type { CardFrameId } from '../types/game';

interface CardFrameOrnamentProps {
  frameId?: CardFrameId | null;
  compact?: boolean;
  hideSideMedallions?: boolean;
}

/**
 * Pure metallic gunmetal/steel architectural metalwork overlays for every card frame preset.
 * Frames differ strictly by silhouette, corner spurs, crests, and diamond clasps—never painted colors.
 */
export const CardFrameOrnament: React.FC<CardFrameOrnamentProps> = ({
  frameId = 'default',
  compact = false,
  hideSideMedallions = false,
}) => {
  const shape = frameId ?? 'default';

  const metalLight = '#c4c9d1';
  const metalMid = '#737882';
  const metalDark = '#23262c';
  const metalInk = '#111317';

  if (shape === 'default') {
    if (hideSideMedallions) return null;
    const sz = compact ? 'w-2 h-2' : 'w-2.5 h-2.5';
    return (
      <>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -left-[5px] top-1/2 -translate-y-1/2 ${sz} rotate-45 border z-30`}
          style={{ background: metalMid, borderColor: metalLight }}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-[5px] top-1/2 -translate-y-1/2 ${sz} rotate-45 border z-30`}
          style={{ background: metalMid, borderColor: metalLight }}
        />
      </>
    );
  }

  const cornerSize = compact ? 'w-5 h-5' : 'w-8 h-8';
  const crestW = compact ? 'w-11 h-3' : 'w-16 h-4';
  const sideW = compact ? 'w-3.5 h-6' : 'w-5 h-9';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {/* Subtle metallic inner chamfer line */}
      <div
        className="absolute inset-[3px] rounded-[10px] border border-[#a1a7b3]/25"
        style={{ boxShadow: 'inset 0 0 8px rgba(0,0,0,0.65)' }}
      />

      {/* ================= FLAME X (Crowned Peak + Winged Side Diamonds + Mitered Corner Spurs) ================= */}
      {shape === 'flame-x' && (
        <>
          {/* Top Center Pointed Pediment Crest */}
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[6px]' : '-top-[9px]'} ${crestW}`}
          >
            <polygon
              points="4,17 24,17 40,2 56,17 76,17 58,19 40,14 22,19"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.4"
            />
            <polygon
              points="40,5 46,11 40,17 34,11"
              fill={metalMid}
              stroke={metalLight}
              strokeWidth="1.1"
            />
            <polygon points="40,8 43,11 40,14 37,11" fill="#e5e7eb" />
          </svg>

          {/* Bottom Center Pointed Finial Crest */}
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[6px]' : '-bottom-[9px]'} ${crestW}`}
          >
            <polygon
              points="4,3 24,3 40,18 56,3 76,3 58,1 40,6 22,1"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.4"
            />
            <polygon
              points="40,3 46,9 40,15 34,9"
              fill={metalMid}
              stroke={metalLight}
              strokeWidth="1.1"
            />
            <polygon points="40,6 43,9 40,12 37,9" fill="#e5e7eb" />
          </svg>

          {/* Left & Right Winged Double-Diamond Medallions */}
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-left-[8px]' : '-left-[11px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="14,2 21,10 17,22 21,34 14,42 10,31 2,22 10,13"
                  fill={metalDark}
                  stroke={metalLight}
                  strokeWidth="1.4"
                />
                <polygon
                  points="12,13 18,22 12,31 5,22"
                  fill={metalMid}
                  stroke={metalLight}
                  strokeWidth="1.1"
                />
                <polygon points="12,17 15,22 12,27 8,22" fill="#e5e7eb" />
              </svg>

              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-right-[8px]' : '-right-[11px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="10,2 3,10 7,22 3,34 10,42 14,31 22,22 14,13"
                  fill={metalDark}
                  stroke={metalLight}
                  strokeWidth="1.4"
                />
                <polygon
                  points="12,13 19,22 12,31 6,22"
                  fill={metalMid}
                  stroke={metalLight}
                  strokeWidth="1.1"
                />
                <polygon points="12,17 16,22 12,27 9,22" fill="#e5e7eb" />
              </svg>
            </>
          )}

          {/* 4 Mitered Steel Corner Spurs */}
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <path
                d="M2 22 L2 5 L5 2 L22 2 L18 6 L8 6 L6 8 L6 18 Z"
                fill={metalDark}
                stroke={metalLight}
                strokeWidth="1.2"
              />
              <path d="M5 13 L5 5 L13 5" fill="none" stroke="#e5e7eb" strokeWidth="1" opacity="0.7" />
              <polygon points="4,4 7,4 4,7" fill={metalLight} />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOID SPIRE (Cathedral Corner Spires & Elongated Side Sigils) ================= */}
      {shape === 'void-abyss' && (
        <>
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[10px]'} ${crestW}`}
          >
            <polygon
              points="18,18 28,12 40,1 52,12 62,18 40,15"
              fill={metalInk}
              stroke={metalLight}
              strokeWidth="1.3"
            />
            <polygon points="40,4 43,12 40,17 37,12" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
          </svg>
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[7px]' : '-bottom-[10px]'} ${crestW}`}
          >
            <polygon
              points="18,2 28,8 40,19 52,8 62,2 40,5"
              fill={metalInk}
              stroke={metalLight}
              strokeWidth="1.3"
            />
            <polygon points="40,3 43,8 40,16 37,8" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
          </svg>

          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 22 46"
                className={`absolute ${compact ? '-left-[7px]' : '-left-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="13,1 18,14 14,23 18,32 13,45 5,23"
                  fill={metalDark}
                  stroke={metalLight}
                  strokeWidth="1.3"
                />
                <polygon points="12,10 15,23 12,36 8,23" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
              </svg>
              <svg
                viewBox="0 0 22 46"
                className={`absolute ${compact ? '-right-[7px]' : '-right-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="9,1 4,14 8,23 4,32 9,45 17,23"
                  fill={metalDark}
                  stroke={metalLight}
                  strokeWidth="1.3"
                />
                <polygon points="10,10 14,23 10,36 7,23" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
              </svg>
            </>
          )}

          {[
            'top-[-3px] left-[-3px]',
            'top-[-3px] right-[-3px] scale-x-[-1]',
            'bottom-[-3px] left-[-3px] scale-y-[-1]',
            'bottom-[-3px] right-[-3px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <path
                d="M2 24 L2 10 L10 2 L24 2 L18 7 L11 7 L7 11 L7 18 Z"
                fill={metalInk}
                stroke={metalLight}
                strokeWidth="1.2"
              />
              <polygon points="3,3 9,3 3,9" fill={metalMid} stroke={metalLight} strokeWidth="0.8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= IMPERIAL CREST (Stepped Temple Corners & Crown Plinths) ================= */}
      {shape === 'runic-gold' && (
        <>
          <svg
            viewBox="0 0 90 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[5px]' : '-top-[7px]'} ${crestW}`}
          >
            <polygon
              points="6,16 16,6 74,6 84,16"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.3"
            />
            <polygon points="45,3 50,9 45,15 40,9" fill="#d1d5db" stroke={metalDark} strokeWidth="1" />
            <polygon points="27,7 30,10 27,13 24,10" fill={metalMid} />
            <polygon points="63,7 66,10 63,13 60,10" fill={metalMid} />
          </svg>
          <svg
            viewBox="0 0 90 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[5px]' : '-bottom-[7px]'} ${crestW}`}
          >
            <polygon
              points="6,2 16,12 74,12 84,2"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.3"
            />
            <polygon points="45,3 50,9 45,15 40,9" fill="#d1d5db" stroke={metalDark} strokeWidth="1" />
          </svg>

          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 22 40"
                className={`absolute ${compact ? '-left-[6px]' : '-left-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="10,4 18,10 18,30 10,36 4,28 4,12" fill={metalDark} stroke={metalLight} strokeWidth="1.3" />
                <rect x="8" y="14" width="6" height="12" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
              </svg>
              <svg
                viewBox="0 0 22 40"
                className={`absolute ${compact ? '-right-[6px]' : '-right-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="12,4 4,10 4,30 12,36 18,28 18,12" fill={metalDark} stroke={metalLight} strokeWidth="1.3" />
                <rect x="8" y="14" width="6" height="12" fill={metalMid} stroke={metalLight} strokeWidth="0.9" />
              </svg>
            </>
          )}

          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <path
                d="M2 20 L2 2 L20 2 L20 7 L11 7 L11 11 L7 11 L7 20 Z"
                fill={metalDark}
                stroke={metalLight}
                strokeWidth="1.3"
              />
              <rect x="4" y="4" width="4" height="4" fill={metalLight} />
            </svg>
          ))}
        </>
      )}

      {/* ================= BASTION PLATE (Heavy Chamfered Armor Corners & Shield Latches) ================= */}
      {shape === 'frost-iron' && (
        <>
          <svg
            viewBox="0 0 80 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[5px]' : '-top-[6px]'} ${crestW}`}
          >
            <polygon
              points="10,16 14,4 66,4 70,16"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.4"
            />
            <line x1="20" y1="10" x2="60" y2="10" stroke={metalLight} strokeWidth="1.2" />
            <circle cx="18" cy="10" r="1.5" fill={metalLight} />
            <circle cx="62" cy="10" r="1.5" fill={metalLight} />
          </svg>
          <svg
            viewBox="0 0 80 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[5px]' : '-bottom-[6px]'} ${crestW}`}
          >
            <polygon
              points="10,2 14,14 66,14 70,2"
              fill={metalDark}
              stroke={metalLight}
              strokeWidth="1.4"
            />
            <line x1="20" y1="8" x2="60" y2="8" stroke={metalLight} strokeWidth="1.2" />
          </svg>

          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 22 40"
                className={`absolute ${compact ? '-left-[6px]' : '-left-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="4,8 17,4 17,36 4,32" fill={metalDark} stroke={metalLight} strokeWidth="1.4" />
                <circle cx="11" cy="13" r="1.5" fill={metalLight} />
                <circle cx="11" cy="27" r="1.5" fill={metalLight} />
              </svg>
              <svg
                viewBox="0 0 22 40"
                className={`absolute ${compact ? '-right-[6px]' : '-right-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="18,8 5,4 5,36 18,32" fill={metalDark} stroke={metalLight} strokeWidth="1.4" />
                <circle cx="11" cy="13" r="1.5" fill={metalLight} />
                <circle cx="11" cy="27" r="1.5" fill={metalLight} />
              </svg>
            </>
          )}

          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,22 2,11 11,2 22,2 22,8 13,8 8,13 8,22"
                fill={metalDark}
                stroke={metalLight}
                strokeWidth="1.4"
              />
              <circle cx="10" cy="10" r="1.6" fill={metalLight} />
            </svg>
          ))}
        </>
      )}

      {/* ================= SERPENT FANG (Barbed Talon Corners & Spiked Thorns) ================= */}
      {shape === 'venom-thorns' && (
        <>
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[6px]' : '-top-[8px]'} ${crestW}`}
          >
            <polygon
              points="10,18 24,4 32,14 40,2 48,14 56,4 70,18"
              fill={metalInk}
              stroke={metalLight}
              strokeWidth="1.2"
            />
          </svg>
          <svg
            viewBox="0 0 80 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[6px]' : '-bottom-[8px]'} ${crestW}`}
          >
            <polygon
              points="10,2 24,16 32,6 40,18 48,6 56,16 70,2"
              fill={metalInk}
              stroke={metalLight}
              strokeWidth="1.2"
            />
          </svg>

          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-left-[8px]' : '-left-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="18,4 7,12 14,18 2,22 14,26 7,32 18,40 15,22"
                  fill={metalInk}
                  stroke={metalLight}
                  strokeWidth="1.2"
                />
              </svg>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-right-[8px]' : '-right-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon
                  points="6,4 17,12 10,18 22,22 10,26 17,32 6,40 9,22"
                  fill={metalInk}
                  stroke={metalLight}
                  strokeWidth="1.2"
                />
              </svg>
            </>
          )}

          {[
            'top-[-3px] left-[-3px]',
            'top-[-3px] right-[-3px] scale-x-[-1]',
            'bottom-[-3px] left-[-3px] scale-y-[-1]',
            'bottom-[-3px] right-[-3px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <path
                d="M2 24 L6 12 L1 3 L12 6 L24 2 L16 8 L9 9 L8 16 Z"
                fill={metalInk}
                stroke={metalLight}
                strokeWidth="1.2"
              />
            </svg>
          ))}
        </>
      )}
    </div>
  );
};

/** Miniature frame shape preview badge used next to the Select Frame dropdown. */
export const FrameShapeSwatch: React.FC<{ frameId: CardFrameId }> = ({ frameId }) => {
  return (
    <div
      aria-label={`Frame shape: ${frameId}`}
      className="relative w-8 h-9 rounded-[4px] p-[2px] shrink-0"
      style={{
        background: 'linear-gradient(165deg, #52565e 0%, #23252a 55%, #3d4047 100%)',
        border: '1.5px solid #9ca3af',
        boxShadow: '0 2px 8px rgba(0,0,0,0.8)',
      }}
    >
      <div className="w-full h-full rounded-[2px] bg-[#121317] border border-[#4b505a]" />
      {frameId === 'flame-x' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#7a808a] border border-[#e5e7eb]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#7a808a] border border-[#e5e7eb]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 rotate-45 bg-[#7a808a] border border-[#e5e7eb]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 rotate-45 bg-[#7a808a] border border-[#e5e7eb]" />
        </>
      )}
      {frameId === 'void-abyss' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-1.5 h-2.5 bg-[#9ca3af] clip-path-triangle" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2 h-2 bg-[#d1d5db]" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2 h-2 bg-[#d1d5db]" />
        </>
      )}
      {frameId === 'runic-gold' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] left-1 right-1 h-1 bg-[#d1d5db]" />
          <span className="pointer-events-none absolute -bottom-[2px] left-1 right-1 h-1 bg-[#d1d5db]" />
        </>
      )}
      {frameId === 'frost-iron' && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 w-2 h-2 bg-[#9ca3af]" />
          <span className="pointer-events-none absolute top-0 right-0 w-2 h-2 bg-[#9ca3af]" />
          <span className="pointer-events-none absolute bottom-0 left-0 w-2 h-2 bg-[#9ca3af]" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-2 h-2 bg-[#9ca3af]" />
        </>
      )}
      {frameId === 'venom-thorns' && (
        <>
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-1.5 h-3 bg-[#d1d5db] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-1.5 h-3 bg-[#d1d5db] -rotate-12" />
        </>
      )}
    </div>
  );
};
