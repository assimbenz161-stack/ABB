import React from 'react';
import type { ArtPresetKey } from '../types/game';
import { BUNDLED_CARD_ART } from '../data/artRegistry';

interface FantasyArtProps {
  artKey: ArtPresetKey;
  customArtUrl?: string;
  cachedArtMap?: Record<string, string>;
  alt: string;
  className?: string;
  artScale?: number;
  artPanX?: number;
  artPanY?: number;
}

export const ART_PRESET_OPTIONS: { key: ArtPresetKey; label: string }[] = [
  { key: 'shadow-fiend', label: 'Shadow Fiend (Crystal Dragon)' },
  { key: 'abyssal-titan', label: 'Abyssal Titan (Horned Demon)' },
  { key: 'ember-drake', label: 'Inferno Drake (Magma Wyrm)' },
  { key: 'solar-valkyrie', label: 'Crystal Guardian (Valkyrie)' },
  { key: 'venom-hydra', label: 'Venom Hydra (AI Portrait)' },
  { key: 'storm-archon', label: 'Storm Archon (AI Portrait)' },
  { key: 'void-reaper', label: 'Void Reaper (AI Portrait)' },
  { key: 'iron-colossus', label: 'Iron Colossus (AI Portrait)' },
  { key: 'frost-wraith', label: 'Frost Wraith (AI Portrait)' },
  { key: 'blood-knight', label: 'Blood Knight (AI Portrait)' },
  { key: 'oracle-wyrm', label: 'Oracle Wyrm (AI Portrait)' },
  { key: 'abyssal-oracle', label: 'Abyssal Oracle (AI Portrait)' },
  { key: 'ironclad-warrior', label: 'Ironclad Warrior (Evolution)' },
  { key: 'emberfang-warrior', label: 'Emberfang — Blazing Claws' },
  { key: 'emberfang-blade', label: 'Emberfang — Steel Saber' },
  { key: 'emberfang-flameblade', label: 'Emberfang — Flameblade' },
  { key: 'frostveil-initiate', label: 'Frostveil — Cryo Initiate' },
  { key: 'frostveil-warden', label: 'Frostveil — Glacial Warden' },
  { key: 'frostveil-archon', label: 'Frostveil — Tempest Archon' },
  { key: 'frostveil-sovereign', label: 'Frostveil — Apex Sovereign' },
  { key: 'voltreaver-squire', label: 'Voltreaver — Storm Squire' },
  { key: 'voltreaver-striker', label: 'Voltreaver — Tempest Striker' },
  { key: 'voltreaver-archon', label: 'Voltreaver — Thunder Archon' },
  { key: 'voltreaver-sovereign', label: 'Voltreaver — Maelstrom Sovereign' },
];

const FALLBACK_PAINTED_VARIANT: Record<
  ArtPresetKey,
  { src: string; filter?: string }
> = {
  'shadow-fiend': { src: BUNDLED_CARD_ART['shadow-fiend']! },
  'abyssal-titan': { src: BUNDLED_CARD_ART['abyssal-titan']! },
  'ember-drake': { src: BUNDLED_CARD_ART['ember-drake']! },
  'solar-valkyrie': { src: BUNDLED_CARD_ART['solar-valkyrie']! },
  'venom-hydra': {
    src: BUNDLED_CARD_ART['ember-drake']!,
    filter: 'hue-rotate(105deg) saturate(1.25) contrast(1.06)',
  },
  'storm-archon': {
    src: BUNDLED_CARD_ART['solar-valkyrie']!,
    filter: 'hue-rotate(175deg) saturate(1.18) contrast(1.08)',
  },
  'void-reaper': {
    src: BUNDLED_CARD_ART['abyssal-titan']!,
    filter: 'hue-rotate(95deg) saturate(1.3) brightness(0.92)',
  },
  'iron-colossus': {
    src: BUNDLED_CARD_ART['abyssal-titan']!,
    filter: 'sepia(0.45) contrast(1.12) brightness(0.95)',
  },
  'frost-wraith': {
    src: BUNDLED_CARD_ART['shadow-fiend']!,
    filter: 'hue-rotate(18deg) saturate(1.25) brightness(1.05)',
  },
  'blood-knight': {
    src: BUNDLED_CARD_ART['solar-valkyrie']!,
    filter: 'hue-rotate(-45deg) saturate(1.35) contrast(1.1) brightness(0.9)',
  },
  'oracle-wyrm': {
    src: BUNDLED_CARD_ART['ember-drake']!,
    filter: 'hue-rotate(155deg) saturate(1.2) brightness(1.02)',
  },
  'abyssal-oracle': {
    src: BUNDLED_CARD_ART['solar-valkyrie']!,
    filter: 'hue-rotate(118deg) saturate(1.15) brightness(0.95) contrast(1.08)',
  },
  'ironclad-warrior': {
    src: BUNDLED_CARD_ART['ironclad-warrior']!,
  },
  'emberfang-warrior': {
    src: BUNDLED_CARD_ART['emberfang-warrior']!,
  },
  'emberfang-blade': {
    src: BUNDLED_CARD_ART['emberfang-blade']!,
  },
  'emberfang-flameblade': {
    src: BUNDLED_CARD_ART['emberfang-flameblade']!,
  },
  'frostveil-initiate': {
    src: BUNDLED_CARD_ART['frostveil-initiate']!,
  },
  'frostveil-warden': {
    src: BUNDLED_CARD_ART['frostveil-warden']!,
  },
  'frostveil-archon': {
    src: BUNDLED_CARD_ART['frostveil-archon']!,
  },
  'frostveil-sovereign': {
    src: BUNDLED_CARD_ART['frostveil-sovereign']!,
  },
  'voltreaver-squire': {
    src: BUNDLED_CARD_ART['voltreaver-squire']!,
  },
  'voltreaver-striker': {
    src: BUNDLED_CARD_ART['voltreaver-striker']!,
  },
  'voltreaver-archon': {
    src: BUNDLED_CARD_ART['voltreaver-archon']!,
  },
  'voltreaver-sovereign': {
    src: BUNDLED_CARD_ART['voltreaver-sovereign']!,
  },
};

export const FantasyArt: React.FC<FantasyArtProps> = ({
  artKey,
  customArtUrl,
  cachedArtMap,
  alt,
  className = '',
  artScale,
  artPanX,
  artPanY,
}) => {
  const scaleFactor =
    typeof artScale === 'number' && Number.isFinite(artScale) ? artScale / 100 : 1;
  const panX = typeof artPanX === 'number' && Number.isFinite(artPanX) ? artPanX : 0;
  const panY = typeof artPanY === 'number' && Number.isFinite(artPanY) ? artPanY : 0;
  const hasTransform = scaleFactor !== 1 || panX !== 0 || panY !== 0;

  const cachedOrCustom = customArtUrl || cachedArtMap?.[artKey];
  if (cachedOrCustom) {
    return (
      <img
        src={cachedOrCustom}
        alt={alt}
        referrerPolicy="no-referrer"
        style={
          hasTransform
            ? {
                transform: `translate(${panX * 0.45}%, ${panY * 0.45}%) scale(${scaleFactor})`,
                transformOrigin: 'center center',
              }
            : undefined
        }
        className={`w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  const variant = FALLBACK_PAINTED_VARIANT[artKey] || FALLBACK_PAINTED_VARIANT['shadow-fiend'];
  const imgStyle: React.CSSProperties | undefined =
    variant.filter || hasTransform
      ? {
          ...(variant.filter ? { filter: variant.filter } : {}),
          ...(hasTransform
            ? {
                transform: `translate(${panX * 0.45}%, ${panY * 0.45}%) scale(${scaleFactor})`,
                transformOrigin: 'center center',
              }
            : {}),
        }
      : undefined;

  return (
    <img
      src={variant.src}
      alt={alt}
      referrerPolicy="no-referrer"
      style={imgStyle}
      className={`w-full h-full object-cover select-none ${className}`}
    />
  );
};
