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
  { key: 'terrabane-warden', label: 'Terrabane — Stone Warden' },
  { key: 'terrabane-lvl1', label: 'Terrabane Lv 1 — Basalt Initiate' },
  { key: 'terrabane-lvl2', label: 'Terrabane Lv 2 — Granite Sentinel' },
  { key: 'terrabane-lvl3', label: 'Terrabane Lv 3 — Runic Monolith' },
  { key: 'terrabane-lvl4', label: 'Terrabane Lv 4 — Crag Titan' },
  { key: 'terrabane-lvl5', label: 'Terrabane Lv 5 — Titan Bastion' },
  { key: 'terrabane-lvl6', label: 'Terrabane Lv 6 — Caldera Apex' },
  { key: 'blightfang-reaper', label: 'Blightfang — Venom Reaper' },
  { key: 'blightfang-lvl1', label: 'Blightfang Lv 1 — Swamp Scout' },
  { key: 'blightfang-lvl2', label: 'Blightfang Lv 2 — Viper Assassin' },
  { key: 'blightfang-lvl3', label: 'Blightfang Lv 3 — Plague Stalker' },
  { key: 'blightfang-lvl4', label: 'Blightfang Lv 4 — Cobra Knight' },
  { key: 'blightfang-lvl5', label: 'Blightfang Lv 5 — Blight Archon' },
  { key: 'blightfang-lvl6', label: 'Blightfang Lv 6 — Hydra Sovereign' },
  { key: 'dawnblade-paladin', label: 'Dawnblade — Solar Paladin' },
  { key: 'dawnblade-lvl1', label: 'Dawnblade Lv 1 — Ivory Squire' },
  { key: 'dawnblade-lvl2', label: 'Dawnblade Lv 2 — Sun Knight' },
  { key: 'dawnblade-lvl3', label: 'Dawnblade Lv 3 — Sanctum Champion' },
  { key: 'dawnblade-lvl4', label: 'Dawnblade Lv 4 — Seraph Paladin' },
  { key: 'dawnblade-lvl5', label: 'Dawnblade Lv 5 — Solar Templar' },
  { key: 'dawnblade-lvl6', label: 'Dawnblade Lv 6 — Celestial Sovereign' },
  { key: 'duskweaver-warlock', label: 'Duskweaver — Void Warlock' },
  { key: 'duskweaver-lvl1', label: 'Duskweaver Lv 1 — Void Apprentice' },
  { key: 'duskweaver-lvl2', label: 'Duskweaver Lv 2 — Shadow Mystic' },
  { key: 'duskweaver-lvl3', label: 'Duskweaver Lv 3 — Astral Warlock' },
  { key: 'duskweaver-lvl4', label: 'Duskweaver Lv 4 — Void Archmage' },
  { key: 'duskweaver-lvl5', label: 'Duskweaver Lv 5 — Storm Rift Mage' },
  { key: 'duskweaver-lvl6', label: 'Duskweaver Lv 6 — Eclipse Sovereign' },
  { key: 'crimsonhorn-vanguard', label: 'Crimsonhorn — Blood Vanguard' },
  { key: 'crimsonhorn-lvl1', label: 'Crimsonhorn Lv 1 — Iron Brawler' },
  { key: 'crimsonhorn-lvl2', label: 'Crimsonhorn Lv 2 — Blood Knight' },
  { key: 'crimsonhorn-lvl3', label: 'Crimsonhorn Lv 3 — Horned Warlord' },
  { key: 'crimsonhorn-lvl4', label: 'Crimsonhorn Lv 4 — Demon Berserker' },
  { key: 'crimsonhorn-lvl5', label: 'Crimsonhorn Lv 5 — Hellfire Lord' },
  { key: 'crimsonhorn-lvl6', label: 'Crimsonhorn Lv 6 — Abyssal King' },
  { key: 'tidemir-depths', label: 'Tidemir — Abyssal Siren' },
  { key: 'tidemir-lvl1', label: 'Tidemir Lv 1 — Coral Initiate' },
  { key: 'tidemir-lvl2', label: 'Tidemir Lv 2 — Tide Siren' },
  { key: 'tidemir-lvl3', label: 'Tidemir Lv 3 — Abyssal Witch' },
  { key: 'tidemir-lvl4', label: 'Tidemir Lv 4 — Maelstrom Priestess' },
  { key: 'tidemir-lvl5', label: 'Tidemir Lv 5 — Kraken Matron' },
  { key: 'tidemir-lvl6', label: 'Tidemir Lv 6 — Leviathan Queen' },
  { key: 'zephyra-tempest', label: 'Zephyra — Tempest Stalker' },
  { key: 'zephyra-lvl1', label: 'Zephyra Lv 1 — Wind Scout' },
  { key: 'zephyra-lvl2', label: 'Zephyra Lv 2 — Gale Huntress' },
  { key: 'zephyra-lvl3', label: 'Zephyra Lv 3 — Storm Strider' },
  { key: 'zephyra-lvl4', label: 'Zephyra Lv 4 — Cyclone Ranger' },
  { key: 'zephyra-lvl5', label: 'Zephyra Lv 5 — Tempest Bastion' },
  { key: 'zephyra-lvl6', label: 'Zephyra Lv 6 — Sky Sovereign' },
  { key: 'gravehowl-nether', label: 'Gravehowl — Shadow Beast' },
  { key: 'gravehowl-lvl1', label: 'Gravehowl Lv 1 — Nether Pup' },
  { key: 'gravehowl-lvl2', label: 'Gravehowl Lv 2 — Bone Stalker' },
  { key: 'gravehowl-lvl3', label: 'Gravehowl Lv 3 — Shadow Howler' },
  { key: 'gravehowl-lvl4', label: 'Gravehowl Lv 4 — Spectral Alpha' },
  { key: 'gravehowl-lvl5', label: 'Gravehowl Lv 5 — Nether Cerberus' },
  { key: 'gravehowl-lvl6', label: 'Gravehowl Lv 6 — Abyssal Fenrir' },
  { key: 'ironvow-steelforge', label: 'Ironvow — Runic Golem' },
  { key: 'ironvow-lvl1', label: 'Ironvow Lv 1 — Bronze Sentry' },
  { key: 'ironvow-lvl2', label: 'Ironvow Lv 2 — Steam Enforcer' },
  { key: 'ironvow-lvl3', label: 'Ironvow Lv 3 — Forge Warder' },
  { key: 'ironvow-lvl4', label: 'Ironvow Lv 4 — Runic Automaton' },
  { key: 'ironvow-lvl5', label: 'Ironvow Lv 5 — Dreadnought Colossus' },
  { key: 'ironvow-lvl6', label: 'Ironvow Lv 6 — Primeval Titan' },
  { key: 'pyresoul-solstice', label: 'Pyresoul — Solar Phoenix' },
  { key: 'pyresoul-lvl1', label: 'Pyresoul Lv 1 — Ash Hatchling' },
  { key: 'pyresoul-lvl2', label: 'Pyresoul Lv 2 — Cinder Fledgling' },
  { key: 'pyresoul-lvl3', label: 'Pyresoul Lv 3 — Solar Firebird' },
  { key: 'pyresoul-lvl4', label: 'Pyresoul Lv 4 — Solstice Phoenix' },
  { key: 'pyresoul-lvl5', label: 'Pyresoul Lv 5 — Crowned Sunhawk' },
  { key: 'pyresoul-lvl6', label: 'Pyresoul Lv 6 — Supernova Sovereign' },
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
  'terrabane-warden': {
    src: BUNDLED_CARD_ART['terrabane-warden']!,
  },
  'terrabane-lvl1': { src: BUNDLED_CARD_ART['terrabane-lvl1']! },
  'terrabane-lvl2': { src: BUNDLED_CARD_ART['terrabane-lvl2']! },
  'terrabane-lvl3': { src: BUNDLED_CARD_ART['terrabane-lvl3']! },
  'terrabane-lvl4': { src: BUNDLED_CARD_ART['terrabane-lvl4']! },
  'terrabane-lvl5': { src: BUNDLED_CARD_ART['terrabane-lvl5']! },
  'terrabane-lvl6': { src: BUNDLED_CARD_ART['terrabane-lvl6']! },
  'blightfang-reaper': {
    src: BUNDLED_CARD_ART['blightfang-reaper']!,
  },
  'blightfang-lvl1': { src: BUNDLED_CARD_ART['blightfang-lvl1']! },
  'blightfang-lvl2': { src: BUNDLED_CARD_ART['blightfang-lvl2']! },
  'blightfang-lvl3': { src: BUNDLED_CARD_ART['blightfang-lvl3']! },
  'blightfang-lvl4': { src: BUNDLED_CARD_ART['blightfang-lvl4']! },
  'blightfang-lvl5': { src: BUNDLED_CARD_ART['blightfang-lvl5']! },
  'blightfang-lvl6': { src: BUNDLED_CARD_ART['blightfang-lvl6']! },
  'dawnblade-paladin': {
    src: BUNDLED_CARD_ART['dawnblade-paladin']!,
  },
  'dawnblade-lvl1': { src: BUNDLED_CARD_ART['dawnblade-lvl1']! },
  'dawnblade-lvl2': { src: BUNDLED_CARD_ART['dawnblade-lvl2']! },
  'dawnblade-lvl3': { src: BUNDLED_CARD_ART['dawnblade-lvl3']! },
  'dawnblade-lvl4': { src: BUNDLED_CARD_ART['dawnblade-lvl4']! },
  'dawnblade-lvl5': { src: BUNDLED_CARD_ART['dawnblade-lvl5']! },
  'dawnblade-lvl6': { src: BUNDLED_CARD_ART['dawnblade-lvl6']! },
  'duskweaver-warlock': {
    src: BUNDLED_CARD_ART['duskweaver-warlock']!,
  },
  'duskweaver-lvl1': { src: BUNDLED_CARD_ART['duskweaver-lvl1']! },
  'duskweaver-lvl2': { src: BUNDLED_CARD_ART['duskweaver-lvl2']! },
  'duskweaver-lvl3': { src: BUNDLED_CARD_ART['duskweaver-lvl3']! },
  'duskweaver-lvl4': { src: BUNDLED_CARD_ART['duskweaver-lvl4']! },
  'duskweaver-lvl5': { src: BUNDLED_CARD_ART['duskweaver-lvl5']! },
  'duskweaver-lvl6': { src: BUNDLED_CARD_ART['duskweaver-lvl6']! },
  'crimsonhorn-vanguard': {
    src: BUNDLED_CARD_ART['crimsonhorn-vanguard']!,
  },
  'crimsonhorn-lvl1': { src: BUNDLED_CARD_ART['crimsonhorn-lvl1']! },
  'crimsonhorn-lvl2': { src: BUNDLED_CARD_ART['crimsonhorn-lvl2']! },
  'crimsonhorn-lvl3': { src: BUNDLED_CARD_ART['crimsonhorn-lvl3']! },
  'crimsonhorn-lvl4': { src: BUNDLED_CARD_ART['crimsonhorn-lvl4']! },
  'crimsonhorn-lvl5': { src: BUNDLED_CARD_ART['crimsonhorn-lvl5']! },
  'crimsonhorn-lvl6': { src: BUNDLED_CARD_ART['crimsonhorn-lvl6']! },
  'tidemir-depths': { src: BUNDLED_CARD_ART['tidemir-depths']! },
  'tidemir-lvl1': { src: BUNDLED_CARD_ART['tidemir-lvl1']! },
  'tidemir-lvl2': { src: BUNDLED_CARD_ART['tidemir-lvl2']! },
  'tidemir-lvl3': { src: BUNDLED_CARD_ART['tidemir-lvl3']! },
  'tidemir-lvl4': { src: BUNDLED_CARD_ART['tidemir-lvl4']! },
  'tidemir-lvl5': { src: BUNDLED_CARD_ART['tidemir-lvl5']! },
  'tidemir-lvl6': { src: BUNDLED_CARD_ART['tidemir-lvl6']! },
  'zephyra-tempest': { src: BUNDLED_CARD_ART['zephyra-tempest']! },
  'zephyra-lvl1': { src: BUNDLED_CARD_ART['zephyra-lvl1']! },
  'zephyra-lvl2': { src: BUNDLED_CARD_ART['zephyra-lvl2']! },
  'zephyra-lvl3': { src: BUNDLED_CARD_ART['zephyra-lvl3']! },
  'zephyra-lvl4': { src: BUNDLED_CARD_ART['zephyra-lvl4']! },
  'zephyra-lvl5': { src: BUNDLED_CARD_ART['zephyra-lvl5']! },
  'zephyra-lvl6': { src: BUNDLED_CARD_ART['zephyra-lvl6']! },
  'gravehowl-nether': { src: BUNDLED_CARD_ART['gravehowl-nether']! },
  'gravehowl-lvl1': { src: BUNDLED_CARD_ART['gravehowl-lvl1']! },
  'gravehowl-lvl2': { src: BUNDLED_CARD_ART['gravehowl-lvl2']! },
  'gravehowl-lvl3': { src: BUNDLED_CARD_ART['gravehowl-lvl3']! },
  'gravehowl-lvl4': { src: BUNDLED_CARD_ART['gravehowl-lvl4']! },
  'gravehowl-lvl5': { src: BUNDLED_CARD_ART['gravehowl-lvl5']! },
  'gravehowl-lvl6': { src: BUNDLED_CARD_ART['gravehowl-lvl6']! },
  'ironvow-steelforge': { src: BUNDLED_CARD_ART['ironvow-steelforge']! },
  'ironvow-lvl1': { src: BUNDLED_CARD_ART['ironvow-lvl1']! },
  'ironvow-lvl2': { src: BUNDLED_CARD_ART['ironvow-lvl2']! },
  'ironvow-lvl3': { src: BUNDLED_CARD_ART['ironvow-lvl3']! },
  'ironvow-lvl4': { src: BUNDLED_CARD_ART['ironvow-lvl4']! },
  'ironvow-lvl5': { src: BUNDLED_CARD_ART['ironvow-lvl5']! },
  'ironvow-lvl6': { src: BUNDLED_CARD_ART['ironvow-lvl6']! },
  'pyresoul-solstice': { src: BUNDLED_CARD_ART['pyresoul-solstice']! },
  'pyresoul-lvl1': { src: BUNDLED_CARD_ART['pyresoul-lvl1']! },
  'pyresoul-lvl2': { src: BUNDLED_CARD_ART['pyresoul-lvl2']! },
  'pyresoul-lvl3': { src: BUNDLED_CARD_ART['pyresoul-lvl3']! },
  'pyresoul-lvl4': { src: BUNDLED_CARD_ART['pyresoul-lvl4']! },
  'pyresoul-lvl5': { src: BUNDLED_CARD_ART['pyresoul-lvl5']! },
  'pyresoul-lvl6': { src: BUNDLED_CARD_ART['pyresoul-lvl6']! },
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
