import type { VisualArtAura } from '../game/effectVisuals';

type EffectAuraOverlayVariant = 'board' | 'hero' | 'preview';

interface EffectAuraOverlayProps {
  aura: VisualArtAura;
  variant: EffectAuraOverlayVariant;
}

const overlayShape: Record<
  EffectAuraOverlayVariant,
  { ring: string }
> = {
  board: {
    ring: '-inset-1 rounded-t-[26px] sm:rounded-t-[28px] rounded-b-[14px]',
  },
  hero: {
    ring: '-inset-1 rounded-[14px]',
  },
  preview: {
    ring: '-inset-2 rounded-[26px]',
  },
};

export function EffectAuraOverlay({ aura, variant }: EffectAuraOverlayProps) {
  const shape = overlayShape[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
      style={{ perspective: '880px', transformStyle: 'preserve-3d' }}
    >
      {/* Crisp Dark-Fantasy Luminous Rim (zero spinning yellow circles or blobs) */}
      <div
        aria-hidden="true"
        data-testid="effect-art-overlay"
        className={`pointer-events-none absolute z-40 border transition-all duration-200 ${shape.ring}`}
        style={{
          borderColor: aura.ring,
          boxShadow: `0 0 14px ${aura.ring}`,
          transform: 'translateZ(16px)',
        }}
      />
    </div>
  );
}

