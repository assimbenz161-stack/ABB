import React from 'react';
import { POWER_SOCKETS } from '../data/powerSockets';
import type {
  CrestButtonId,
  ElementType,
  PowerSocketId,
  PowerStyleId,
  RarityTier,
  TypeShapeId,
} from '../types/game';
import {
  getPowerStyleSpec,
  getRarityButtonColors,
  getTypeShapeSpec,
} from '../game/cardForgeStyles';

import { soundEngine } from '../audio/soundEngine';
import { formatStatDisplay } from '../game/cardLogic';

interface PowerSocketIconProps {
  socketId: PowerSocketId;
  size?: 'sm' | 'md' | 'lg';
  used?: boolean;
  cooldownTurns?: number;
  charging?: boolean;
  disabled?: boolean;
  interactive?: boolean;
  showTooltip?: boolean;
  tooltipSide?: 'left' | 'right' | 'top';
  onClick?: () => void;
  title?: string;
  buttonRef?: (el: HTMLElement | null) => void;
}

export const PowerSocketIcon: React.FC<PowerSocketIconProps> = ({
  socketId,
  size = 'md',
  used = false,
  cooldownTurns = 0,
  charging = false,
  disabled = false,
  interactive = false,
  showTooltip = false,
  tooltipSide = 'right',
  onClick,
  title,
  buttonRef,
}) => {
  const def = POWER_SOCKETS[socketId];
  const onCooldown = cooldownTurns > 0 || used;
  const dim =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12';

  const content = (
    <div
      className={`relative ${dim} rounded-full flex items-center justify-center transition-transform duration-150 ${
        onCooldown ? 'opacity-45 grayscale-[0.65]' : ''
      } ${charging ? 'scale-125' : ''}`}
      style={{
        background: `radial-gradient(circle at 35% 28%, ${def.beamSecondary}30, ${def.ringBg} 72%, #0a090c 100%)`,
        border: `2.5px solid ${onCooldown ? '#52525b' : def.ringBorder}`,
        boxShadow: charging
          ? `0 0 24px ${def.beamColor}, 0 0 8px #ffffff`
          : onCooldown
          ? 'inset 0 2px 4px rgba(0,0,0,0.85)'
          : `0 0 12px ${def.beamColor}66, inset 0 1px 2px rgba(255,255,255,0.28)`,
      }}
    >
      {renderSocketGlyph(socketId, def.beamSecondary, def.beamColor)}

      {cooldownTurns > 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-black/70 flex items-center justify-center font-mono-nums text-sm font-extrabold text-amber-200"
        >
          {cooldownTurns}
        </span>
      )}
    </div>
  );

  const tooltip = showTooltip && !(interactive && (disabled || charging)) ? (
    <div
      role="tooltip"
      className={`pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute z-50 w-60 rounded-lg p-2.5 text-left fantasy-panel shadow-[0_12px_28px_rgba(0,0,0,0.95)] ${
        tooltipSide === 'left'
          ? 'right-full mr-3 top-1/2 -translate-y-1/2'
          : tooltipSide === 'top'
          ? 'bottom-full mb-2.5 left-1/2 -translate-x-1/2'
          : 'left-full ml-3 top-1/2 -translate-y-1/2'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-display text-xs font-extrabold tracking-wide text-[#f7d894]">
          {def.name}
        </span>
        <span
          className={`text-[9px] font-mono-nums font-bold px-1.5 py-0.5 rounded ${
            cooldownTurns > 0
              ? 'bg-rose-950/90 text-rose-300 border border-rose-500/40'
              : 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40'
          }`}
        >
          {cooldownTurns > 0 ? `CD ${cooldownTurns}T` : `READY · ${def.cooldownTurns}T CD`}
        </span>
      </div>
      <div className="text-[10px] font-bold tracking-wider text-amber-300/90 mb-1">
        {def.formulaText}
      </div>
      <p className="text-[11px] text-[#d5c8b0] leading-snug">{def.effectText}</p>
    </div>
  ) : null;

  if (interactive) {
    return (
      <div className="group relative inline-flex">
        <button
          ref={buttonRef}
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            onClick?.();
          }}
          onMouseEnter={() => {
            if (!disabled && !onCooldown) soundEngine.playHover();
          }}
          disabled={disabled || onCooldown}
          aria-label={title || `${def.name}: ${def.shortLabel}`}
          className={`relative rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
            disabled || onCooldown
              ? 'cursor-not-allowed'
              : 'cursor-pointer hover:scale-110 active:scale-95'
          } transition-transform duration-150`}
        >
          {content}
          {!onCooldown && !disabled && (
            <span
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ boxShadow: `0 0 18px ${def.beamColor}` }}
            />
          )}
        </button>
        {tooltip}
      </div>
    );
  }

  return (
    <div
      ref={buttonRef}
      tabIndex={showTooltip ? 0 : undefined}
      aria-label={showTooltip ? `${def.name}: ${def.formulaText}` : undefined}
      className="group relative inline-flex focus-visible:outline-none"
    >
      {content}
      {tooltip}
    </div>
  );
};

function renderSocketGlyph(id: PowerSocketId, primary: string, accent: string) {
  switch (id) {
    case 'burn':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 2c1.2 3.2 4.5 5 4.5 9.2 0 1.4-.6 2.6-1.4 3.4.3-.9.1-2-.6-2.7-.8 2.1-2.5 3-2.5 5.1 0 1.6 1 2.9 2.4 3.5-1 .3-2.2.5-3.4.5-3.6 0-6.5-2.7-6.5-6.4 0-3.4 2.4-5.7 4.2-8.1C10.2 4.6 11.2 3.2 12 2z"
            fill={accent}
            stroke="#1f0a04"
            strokeWidth="1.2"
          />
          <path d="M12 10.5c1.5 1.8 2 3.2 2 4.7a2.5 2.5 0 0 1-5 0c0-1.6 1.2-3 3-4.7z" fill={primary} />
        </svg>
      );
    case 'armor':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <path
            d="M12 2.5L4.5 5.5v6.2c0 4.9 3.2 8.9 7.5 10.3 4.3-1.4 7.5-5.4 7.5-10.3V5.5L12 2.5z"
            fill={accent}
            stroke="#0f172a"
            strokeWidth="1.4"
          />
          <path d="M12 4.5v15.2c3.1-1.1 5.5-4.3 5.5-8V6.8L12 4.5z" fill={primary} opacity="0.7" />
        </svg>
      );
    case 'haste':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M13.5 2L5 13.5h6l-1.5 8.5L19 10.5h-6L13.5 2z"
            fill={primary}
            stroke="#422006"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'drain':
      return (
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]">
          <path
            d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z"
            fill={accent}
            stroke="#1e0736"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="3.4" fill={primary} />
          <circle cx="12" cy="12" r="1.4" fill="#1e0736" />
        </svg>
      );
    case 'crit':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path d="M4 18L17 4l2 2L6 20z" fill={primary} stroke="#3b0707" strokeWidth="1.2" />
          <path d="M8 20L20 7l1.5 1.5L9.5 21.5z" fill={accent} stroke="#3b0707" strokeWidth="1.2" />
          <path d="M3 13L13 3l1.5 1.5L4.5 14.5z" fill={accent} stroke="#3b0707" strokeWidth="1.2" />
        </svg>
      );
    case 'poison':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 3c-4 0-7 2.8-7 6.5 0 2.2 1.1 4.1 2.7 5.2V18h8.6v-3.3c1.6-1.1 2.7-3 2.7-5.2C19 5.8 16 3 12 3z"
            fill={accent}
            stroke="#052e16"
            strokeWidth="1.3"
          />
          <circle cx="9.5" cy="10" r="1.6" fill="#052e16" />
          <circle cx="14.5" cy="10" r="1.6" fill="#052e16" />
          <path d="M9.5 18v2.5M12 18v2.5M14.5 18v2.5" stroke={primary} strokeWidth="1.6" />
        </svg>
      );
    case 'fury':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 3l2.5 5.5L20 7l-2 5.5 3.5 3.5-5.5 1.5L12 22l-4-4.5L2.5 16l3.5-3.5L4 7l5.5 1.5L12 3z"
            fill={accent}
            stroke="#431407"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="13" r="2.5" fill={primary} />
        </svg>
      );
    case 'curse':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 3.5c-4.1 0-7 2.8-7 6.4 0 2 1 3.8 2.5 4.9V18h9v-3.2c1.5-1.1 2.5-2.9 2.5-4.9 0-3.6-2.9-6.4-7-6.4z"
            fill={primary}
            stroke="#2e1065"
            strokeWidth="1.3"
          />
          <circle cx="9.4" cy="10.2" r="1.6" fill="#2e1065" />
          <circle cx="14.6" cy="10.2" r="1.6" fill="#2e1065" />
          <path d="M12 12.2l-1.2 1.8h2.4L12 12.2z" fill="#2e1065" />
        </svg>
      );
    case 'blood':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <path
            d="M12 2.5C12 2.5 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 2.5 12 2.5z"
            fill={accent}
            stroke="#450a0a"
            strokeWidth="1.3"
          />
          <path d="M9.8 14.5a2.4 2.4 0 0 0 2.4 2.4" stroke={primary} strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ice':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11M9 4l3 3 3-3M9 20l3-3 3 3"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="12" cy="12" r="2.6" fill={primary} />
        </svg>
      );
    case 'ward':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <path
            d="M12 3l7.5 3v5.5c0 4.8-3.2 8.7-7.5 10-4.3-1.3-7.5-5.2-7.5-10V6L12 3z"
            fill={accent}
            stroke="#1e3a8a"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="11.5" r="2.7" fill={primary} />
        </svg>
      );
    case 'freeze':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <polygon
            points="12,2 19,7 19,17 12,22 5,17 5,7"
            fill={accent}
            stroke="#083344"
            strokeWidth="1.4"
          />
          <polygon points="12,6 16,9 16,15 12,18 8,15 8,9" fill={primary} />
        </svg>
      );
    case 'speed':
      return (
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]">
          <path
            d="M3 8h11a3 3 0 1 0-3-3M2 13h16a3 3 0 1 1-3 3M5 18h8"
            stroke={accent}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'pierce':
      return (
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]">
          <path d="M4 20L19 5l1.5 5.5L15 7 4 20z" fill={accent} stroke="#0f172a" strokeWidth="1.2" />
          <path d="M13 4l7 7" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'storm':
      return (
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]">
          <path
            d="M14.5 2L6 13h5l-2 9 9-12h-5l1.5-8z"
            fill={accent}
            stroke="#0c4a6e"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'dark':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <path
            d="M15.5 3.5a8.5 8.5 0 1 0 5 15.2A7 7 0 0 1 15.5 3.5z"
            fill={accent}
            stroke="#2e1065"
            strokeWidth="1.3"
          />
          <circle cx="17" cy="8" r="1.6" fill={primary} />
        </svg>
      );
    case 'earth':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <polygon
            points="4,18 9,6 14,11 17,5 21,18"
            fill={accent}
            stroke="#451a03"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'guard':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <rect x="5" y="4" width="14" height="15" rx="3" fill={accent} stroke="#0f172a" strokeWidth="1.4" />
          <path d="M12 7v9M8.5 11.5h7" stroke={primary} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'fortify':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M4 20V8h3V5h3v3h4V5h3v3h3v12H4z"
            fill={accent}
            stroke="#0f172a"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fire':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 2c2 4 6 6.2 6 11a6 6 0 0 1-12 0c0-3.2 2-5.4 3.6-7.6.6 1.5 1.8 2 2.4-3.4z"
            fill={primary}
            stroke="#431407"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="14" r="2.2" fill={accent} />
        </svg>
      );
    case 'heal':
      return (
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]">
          <path
            d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5V4z"
            fill={accent}
            stroke="#713f12"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rebirth':
      return (
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]">
          <path
            d="M12 4l2.4 5.2L20 12l-5.6 2.8L12 20l-2.4-5.2L4 12l5.6-2.8L12 4z"
            fill={accent}
            stroke="#7c2d12"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="12" r="2.4" fill={primary} />
        </svg>
      );
    case 'spell':
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <polygon
            points="12,2 19,12 12,22 5,12"
            fill={accent}
            stroke="#1e1b4b"
            strokeWidth="1.3"
          />
          <circle cx="12" cy="12" r="2.8" fill={primary} />
        </svg>
      );
    case 'thorns':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]">
          <path
            d="M12 2l2.4 5.5L20 5l-2.5 5.5L22 14l-6 1.5L14 21l-2-4.5L10 21l-2-5.5L2 14l4.5-3.5L4 5l5.6 2.5L12 2z"
            fill={accent}
            stroke="#451a03"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export const POWER_ORB_GRADIENT =
  'radial-gradient(circle at 32% 24%, #60a5fa 0%, #2563eb 28%, #162e75 64%, #07112e 100%)';

export const POWER_ORB_SHADOW =
  '0 0 16px rgba(37, 99, 235, 0.85), 0 0 5px rgba(147, 197, 253, 0.72), inset 0 2px 4px rgba(191, 219, 254, 0.55), inset 0 -7px 12px rgba(5, 11, 34, 0.92)';

const ELEMENT_PALETTE: Record<
  ElementType,
  { bg: string; topBg: string; border: string; glow: string }
> = {
  DARK: { bg: '#271042', topBg: '#4c1d95', border: '#a855f7', glow: '#d8b4fe' },
  'POISON / DARK': { bg: '#0c301c', topBg: '#15803d', border: '#22c55e', glow: '#86efac' },
  FIRE: { bg: '#5a1b08', topBg: '#c2410c', border: '#f97316', glow: '#fde047' },
  LIGHT: { bg: '#4b3809', topBg: '#ca8a04', border: '#facc15', glow: '#fef9c3' },
  LIGHTNING: { bg: '#0f284e', topBg: '#1d4ed8', border: '#38bdf8', glow: '#fde047' },
  FROST: { bg: '#092d42', topBg: '#0284c7', border: '#7dd3fc', glow: '#e0f2fe' },
  EARTH: { bg: '#332211', topBg: '#92400e', border: '#d97706', glow: '#fcd34d' },
};

function renderElementGlyph(element: ElementType, fillColor: string, className: string) {
  switch (element) {
    case 'FIRE':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path
            d="M12.5 2.5c1.2 3.2 4.5 5 4.5 9.1 0 3.5-2.6 6.4-5.5 6.4S6 15.1 6 11.6c0-2.6 1.6-4.8 3.4-6.9 1.1-1.2 2.2-1.8 3.1-2.2z"
            fill={fillColor}
          />
          <path
            d="M11.8 10.2c1.4 1.5 2 2.9 2 4.3a2.3 2.3 0 0 1-4.6 0c0-1.4 1-2.7 2.6-4.3z"
            fill="#fff7ed"
            opacity="0.85"
          />
        </svg>
      );
    case 'DARK':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path
            d="M12 3.5c-4.1 0-7 2.8-7 6.3 0 2 1 3.7 2.5 4.8V18h9v-3.4c1.5-1.1 2.5-2.8 2.5-4.8 0-3.5-2.9-6.3-7-6.3z"
            fill={fillColor}
          />
          <circle cx="9.4" cy="10.2" r="1.5" fill="#1e0933" />
          <circle cx="14.6" cy="10.2" r="1.5" fill="#1e0933" />
          <path d="M12 12.4l-1.1 1.7h2.2z" fill="#1e0933" />
        </svg>
      );
    case 'POISON / DARK':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path
            d="M12 3c-2.8 3.5-5.5 5.4-5.5 9.2 0 3.2 2.4 5.8 5.5 5.8s5.5-2.6 5.5-5.8C17.5 8.4 14.8 6.5 12 3z"
            fill={fillColor}
          />
          <circle cx="10.2" cy="12.5" r="1.3" fill="#052e16" />
          <circle cx="13.8" cy="12.5" r="1.3" fill="#052e16" />
        </svg>
      );
    case 'LIGHTNING':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M13.5 2L5 13.5h6l-1.5 8.5L19 10.5h-6L13.5 2z" fill={fillColor} />
        </svg>
      );
    case 'FROST':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path
            d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11M9 4l3 2.5L15 4M9 20l3-2.5L15 20"
            stroke={fillColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'EARTH':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <polygon points="12,3 20,18 4,18" fill={fillColor} />
          <polygon points="12,3 15.5,11 10,14 12,18 4,18" fill="#451a03" opacity="0.35" />
        </svg>
      );
    case 'LIGHT':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <polygon
            points="12,2 14.6,9.2 22,12 14.6,14.8 12,22 9.4,14.8 2,12 9.4,9.2"
            fill={fillColor}
          />
        </svg>
      );
  }
}

function renderWarriorHelmGlyph(className: string, accentColor: string) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      {/* Curved upward steel horns */}
      <path
        d="M6.4 9.5C4.3 7.6 3.7 5 4.9 3c.5 1.8 1.9 3.1 3.7 3.7l.3 2.6z"
        fill="#e2e8f0"
        stroke="#0f172a"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M17.6 9.5C19.7 7.6 20.3 5 19.1 3c-.5 1.8-1.9 3.1-3.7 3.7l-.3 2.6z"
        fill="#94a3b8"
        stroke="#0f172a"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Helmet crown and brow plate */}
      <path
        d="M7 10.7c0-3 2.2-5 5-5s5 2 5 5v2.3l-1.5 1.6v4L12 20.7l-3.5-2.1v-4L7 13z"
        fill="#cbd5e1"
        stroke="#0f172a"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Dark recessed faceplate + nose guard */}
      <path d="M8.7 11.4h6.6v4.6L12 18.2l-3.3-2.2z" fill="#1e293b" />
      <path d="M11.2 9.1h1.6v8.4h-1.6z" fill="#f1f5f9" />
      <path d="M9.1 12.2h1.9v1.3H9.1zM13 12.2h1.9v1.3H13z" fill={accentColor} opacity="0.72" />
    </svg>
  );
}

export const ElementEmblem: React.FC<{
  element: ElementType;
  secondaryElement?: ElementType;
  shape?: TypeShapeId;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  sizePx?: number;
  className?: string;
}> = ({
  element,
  secondaryElement,
  shape = 'default',
  scale = 1,
  scaleX,
  scaleY,
  sizePx,
  className = 'w-7 h-7',
}) => {
  const p = ELEMENT_PALETTE[element] || ELEMENT_PALETTE.DARK;
  const hasDual = Boolean(secondaryElement && secondaryElement !== element);
  const p2 = hasDual && secondaryElement ? ELEMENT_PALETTE[secondaryElement] || ELEMENT_PALETTE.DARK : null;
  const shapeSpec = getTypeShapeSpec(shape);
  const isClippedShape = Boolean(shapeSpec.clipPath);
  const radiusClass = shape === 'square' ? 'rounded-[22%]' : 'rounded-full';
  const rawScaleX = scaleX ?? scale;
  const rawScaleY = scaleY ?? scale;
  const safeScaleX = Number.isFinite(rawScaleX) ? Math.max(0.2, Math.min(3.5, rawScaleX)) : 1;
  const safeScaleY = Number.isFinite(rawScaleY) ? Math.max(0.2, Math.min(3.5, rawScaleY)) : 1;
  const resolvedW =
    typeof sizePx === 'number' && Number.isFinite(sizePx)
      ? Math.max(8, Math.round(sizePx * safeScaleX))
      : null;
  const resolvedH =
    typeof sizePx === 'number' && Number.isFinite(sizePx)
      ? Math.max(8, Math.round(sizePx * safeScaleY))
      : null;
  const dimensionStyle: React.CSSProperties =
    resolvedW !== null && resolvedH !== null
      ? { width: `${resolvedW}px`, height: `${resolvedH}px` }
      : safeScaleX !== 1 || safeScaleY !== 1
      ? { transform: `scale(${safeScaleX}, ${safeScaleY})`, transformOrigin: 'center center' }
      : {};
  const dualGlyphCornerClass =
    shape === 'diamond'
      ? 'w-[34%] h-[34%]'
      : isClippedShape
      ? 'w-[38%] h-[38%]'
      : 'w-[44%] h-[44%]';
  const topLeftOffset =
    shape === 'diamond'
      ? 'top-[20%] left-[20%]'
      : isClippedShape
      ? 'top-[15%] left-[15%]'
      : 'top-[11%] left-[11%]';
  const bottomRightOffset =
    shape === 'diamond'
      ? 'bottom-[20%] right-[20%]'
      : isClippedShape
      ? 'bottom-[15%] right-[15%]'
      : 'bottom-[11%] right-[11%]';

  const renderDualInner = () => (
    <>
      {/* Top-left primary element diagonal half */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
          background: `linear-gradient(135deg, ${p.topBg} 0%, ${p.bg} 100%)`,
        }}
      >
        <div className={`absolute ${topLeftOffset} ${dualGlyphCornerClass} flex items-center justify-center`}>
          {renderElementGlyph(element, p.glow, 'w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]')}
        </div>
      </div>

      {/* Bottom-right secondary element diagonal half */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
          background: `linear-gradient(135deg, ${p2!.topBg} 0%, ${p2!.bg} 100%)`,
        }}
      >
        <div className={`absolute ${bottomRightOffset} ${dualGlyphCornerClass} flex items-center justify-center`}>
          {renderElementGlyph(
            secondaryElement!,
            p2!.glow,
            'w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
          )}
        </div>
      </div>

      {/* Crisp metallic diagonal separator */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <line x1="24" y1="0" x2="0" y2="24" stroke="#cbd5e1" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );

  if (isClippedShape && shapeSpec.clipPath) {
    const outerBg = hasDual ? '#9aa0a8' : p.border;
    const outerDropShadow = hasDual
      ? 'drop-shadow(0 2px 5px rgba(0,0,0,0.85))'
      : `drop-shadow(0 0 6px ${p.border}88)`;

    return (
      <div
        className={`relative ${className} shrink-0`}
        style={{ ...dimensionStyle, filter: outerDropShadow }}
      >
        <div
          className="absolute inset-0"
          style={{
            clipPath: shapeSpec.clipPath,
            background: outerBg,
          }}
        >
          <div
            className="absolute inset-[2px] overflow-hidden flex items-center justify-center"
            style={{
              clipPath: shapeSpec.clipPath,
              background: hasDual
                ? '#14151a'
                : `radial-gradient(circle at 35% 30%, ${p.glow}44, ${p.bg} 75%)`,
            }}
          >
            {hasDual && p2
              ? renderDualInner()
              : renderElementGlyph(
                  element,
                  p.glow,
                  shape === 'diamond' ? 'w-[50%] h-[50%]' : 'w-[58%] h-[58%]'
                )}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'earth-monolith') {
    const octClip =
      'polygon(26% 0%, 74% 0%, 100% 26%, 100% 74%, 74% 100%, 26% 100%, 0% 74%, 0% 26%)';
    return (
      <div
        className={`relative ${className} shrink-0`}
        style={{ ...dimensionStyle, filter: 'drop-shadow(0 0 7px rgba(245,158,11,0.5))' }}
      >
        <div
          className="absolute inset-0 p-[2px]"
          style={{
            clipPath: octClip,
            background: 'linear-gradient(145deg, #fde68a 0%, #b45309 55%, #3b3026 100%)',
          }}
        >
          <div
            className="w-full h-full flex items-center justify-center overflow-hidden"
            style={{
              clipPath: octClip,
              background: 'radial-gradient(circle at 35% 30%, #4d3c2b 0%, #211a12 72%, #0f0c08 100%)',
            }}
          >
            {hasDual && p2
              ? renderDualInner()
              : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'venom-chalice') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #173624 0%, #0a1710 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #225438 0%, #0d2115 72%, #050d08 100%)',
          border: '2px solid #4ade80',
          boxShadow: 'inset 0 0 0 1.5px rgba(187,247,208,0.45), 0 0 10px rgba(34,197,94,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'tidal-trident') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #0c4a6e 0%, #032133 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #0369a1 0%, #082f49 72%, #021422 100%)',
          border: '2px solid #38bdf8',
          boxShadow: 'inset 0 0 0 1.5px rgba(186,230,253,0.48), 0 0 11px rgba(56,189,248,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'tempest-bow') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #115e59 0%, #042521 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #0d9488 0%, #042f2e 72%, #021a19 100%)',
          border: '2px solid #2dd4bf',
          boxShadow: 'inset 0 0 0 1.5px rgba(204,251,241,0.48), 0 0 11px rgba(45,212,191,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'wolf-fang') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #581c87 0%, #1a052e 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #6b21a8 0%, #1e0338 72%, #0f011c 100%)',
          border: '2px solid #c084fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(243,232,255,0.48), 0 0 11px rgba(192,132,252,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'cog-anvil') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #78350f 0%, #260f02 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #b45309 0%, #291002 72%, #120601 100%)',
          border: '2px solid #f59e0b',
          boxShadow: 'inset 0 0 0 1.5px rgba(254,243,199,0.48), 0 0 11px rgba(245,158,11,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'phoenix-feather') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #9a3412 0%, #300f04 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #c2410c 0%, #431407 72%, #1c0802 100%)',
          border: '2px solid #fb923c',
          boxShadow: 'inset 0 0 0 1.5px rgba(255,237,213,0.48), 0 0 11px rgba(249,115,22,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'sylph-blossom') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #0f766e 0%, #042f2e 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #14b8a6 0%, #0f766e 72%, #042f2e 100%)',
          border: '2px solid #5eead4',
          boxShadow: 'inset 0 0 0 1.5px rgba(204,251,241,0.48), 0 0 11px rgba(45,212,191,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'dread-scythe') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #166534 0%, #052e16 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #16a34a 0%, #14532d 72%, #052e16 100%)',
          border: '2px solid #4ade80',
          boxShadow: 'inset 0 0 0 1.5px rgba(187,247,208,0.48), 0 0 11px rgba(34,197,94,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'astral-orrery') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #1d4ed8 0%, #0f172a 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #2563eb 0%, #1e3a8a 72%, #0f172a 100%)',
          border: '2px solid #60a5fa',
          boxShadow: 'inset 0 0 0 1.5px rgba(219,234,254,0.48), 0 0 11px rgba(59,130,246,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'hellfire-maul') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #b91c1c 0%, #450a0a 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #dc2626 0%, #7f1d1d 72%, #450a0a 100%)',
          border: '2px solid #f87171',
          boxShadow: 'inset 0 0 0 1.5px rgba(254,226,226,0.48), 0 0 11px rgba(239,68,68,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'venom-dagger') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #6b21a8 0%, #2e1065 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #9333ea 0%, #581c87 72%, #2e1065 100%)',
          border: '2px solid #c084fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(134,239,172,0.5), 0 0 11px rgba(168,85,247,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'thorn-totem') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #059669 0%, #022c22 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #10b981 0%, #065f46 72%, #022c22 100%)',
          border: '2px solid #34d399',
          boxShadow: 'inset 0 0 0 1.5px rgba(209,250,229,0.48), 0 0 11px rgba(16,185,129,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'cryo-halberd') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #0891b2 0%, #083344 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #06b6d4 0%, #155e75 72%, #083344 100%)',
          border: '2px solid #67e8f9',
          boxShadow: 'inset 0 0 0 1.5px rgba(207,250,254,0.48), 0 0 11px rgba(34,211,238,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'radiant-lion') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #ca8a04 0%, #422006 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #eab308 0%, #854d0e 72%, #422006 100%)',
          border: '2px solid #fde047',
          boxShadow: 'inset 0 0 0 1.5px rgba(254,249,195,0.55), 0 0 11px rgba(250,204,21,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'plasma-coil') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #2563eb 0%, #0f172a 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #3b82f6 0%, #1e3a8a 72%, #0f172a 100%)',
          border: '2px solid #60a5fa',
          boxShadow: 'inset 0 0 0 1.5px rgba(244,63,94,0.52), 0 0 11px rgba(59,130,246,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'banshee-wing') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #6b21a8 0%, #1e0b3b 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #9333ea 0%, #4c1d95 72%, #1e0b3b 100%)',
          border: '2px solid #d8b4fe',
          boxShadow: 'inset 0 0 0 1.5px rgba(34,211,238,0.52), 0 0 11px rgba(168,85,247,0.58)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'hellhound-fang') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #ea580c 0%, #3b0f06 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #f97316 0%, #9a3412 72%, #3b0f06 100%)',
          border: '2px solid #fdba74',
          boxShadow: 'inset 0 0 0 1.5px rgba(239,68,68,0.55), 0 0 11px rgba(249,115,22,0.58)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'obsidian-bastion') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #b45309 0%, #291204 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #d97706 0%, #78350f 72%, #291204 100%)',
          border: '2px solid #fcd34d',
          boxShadow: 'inset 0 0 0 1.5px rgba(245,158,11,0.52), 0 0 11px rgba(217,119,6,0.56)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'celestial-lance') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #ca8a04 0%, #2e1904 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #eab308 0%, #854d0e 72%, #2e1904 100%)',
          border: '2px solid #fef08a',
          boxShadow: 'inset 0 0 0 1.5px rgba(56,189,248,0.52), 0 0 11px rgba(250,204,21,0.58)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'alchemical-flask') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #16a34a 0%, #05210e 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #22c55e 0%, #14532d 72%, #05210e 100%)',
          border: '2px solid #86efac',
          boxShadow: 'inset 0 0 0 1.5px rgba(163,230,53,0.52), 0 0 11px rgba(74,222,128,0.56)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'chrono-hourglass') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #0284c7 0%, #0f172a 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #38bdf8 0%, #1e1b4b 72%, #090d1f 100%)',
          border: '2px solid #7dd3fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(192,132,252,0.52), 0 0 11px rgba(56,189,248,0.58)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'glacier-crest') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #0891b2 0%, #082f49 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #22d3ee 0%, #155e75 72%, #082f49 100%)',
          border: '2px solid #a5f3fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(251,191,36,0.48), 0 0 11px rgba(34,211,238,0.58)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'solar-halo') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #634d18 0%, #291e07 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #7a6021 0%, #33270c 72%, #140f04 100%)',
          border: '2px solid #fef08a',
          boxShadow: 'inset 0 0 0 1.5px rgba(250,204,21,0.6), 0 0 11px rgba(250,204,21,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'void-astrolabe') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #2d1f52 0%, #140d26 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #3a276b 0%, #191033 72%, #0a0617 100%)',
          border: '2px solid #c084fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(233,213,255,0.45), 0 0 11px rgba(168,85,247,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (shape === 'blood-signet') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #5c191e 0%, #24090c 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : 'radial-gradient(circle at 35% 30%, #701d23 0%, #2e0b0e 72%, #120405 100%)',
          border: '2px solid #f87171',
          boxShadow: 'inset 0 0 0 1.5px rgba(254,202,202,0.48), 0 0 11px rgba(220,38,38,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(element, p.glow, 'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]')}
      </div>
    );
  }

  if (hasDual && p2) {
    return (
      <div
        className={`relative ${className} ${radiusClass} overflow-hidden shrink-0`}
        style={{
          ...dimensionStyle,
          border: '2px solid #9aa0a8',
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.28), 0 2px 8px rgba(0,0,0,0.85)',
        }}
      >
        {renderDualInner()}
      </div>
    );
  }

  if (shape === 'warrior-helm') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, ${p.topBg} 0%, ${p.bg} 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : `radial-gradient(circle at 38% 30%, ${p.topBg} 0%, ${p.bg} 78%, #12091f 100%)`,
          border: '2px solid #94a3b8',
          boxShadow: `inset 0 0 0 1.5px ${p.border}88, 0 0 10px ${p.border}66`,
        }}
      >
        {renderWarriorHelmGlyph('w-[74%] h-[74%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]', p.glow)}
      </div>
    );
  }

  if (shape === 'ember-medallion') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background: `radial-gradient(circle at 35% 30%, #3a312c 0%, #1c1714 70%, #0d0b0a 100%)`,
          border: '2px solid #9e8e7e',
          boxShadow: `inset 0 0 0 1.5px ${p.border}88, 0 0 10px ${p.border}55`,
        }}
      >
        {renderElementGlyph(
          element,
          p.glow,
          'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]'
        )}
      </div>
    );
  }

  if (shape === 'frost-crystal') {
    const octClip =
      'polygon(28% 0%, 72% 0%, 100% 28%, 100% 72%, 72% 100%, 28% 100%, 0% 72%, 0% 28%)';
    return (
      <div
        className={`relative ${className} shrink-0`}
        style={{
          ...dimensionStyle,
          filter: `drop-shadow(0 0 7px ${p.border}88)`,
        }}
      >
        <div
          className="absolute inset-0 p-[2px]"
          style={{
            clipPath: octClip,
            background: 'linear-gradient(145deg, #e0f2fe 0%, #38bdf8 48%, #1e3a5f 100%)',
          }}
        >
          <div
            className="w-full h-full flex items-center justify-center overflow-hidden"
            style={{
              clipPath: octClip,
              background: 'radial-gradient(circle at 35% 30%, #1e3a5f 0%, #0d1828 72%, #060b13 100%)',
            }}
          >
            {hasDual && p2
              ? renderDualInner()
              : renderElementGlyph(
                  element,
                  p.glow,
                  'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]'
                )}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'storm-coil') {
    return (
      <div
        className={`relative ${className} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
        style={{
          ...dimensionStyle,
          background:
            hasDual && p2
              ? `linear-gradient(135deg, #1b2d4d 0%, #0e1729 48%, ${p2.bg} 52%, ${p2.topBg} 100%)`
              : `radial-gradient(circle at 35% 30%, #26406b 0%, #101b30 72%, #070b14 100%)`,
          border: '2px solid #7dd3fc',
          boxShadow: 'inset 0 0 0 1.5px rgba(251,191,36,0.55), 0 0 11px rgba(56,189,248,0.55)',
        }}
      >
        {hasDual && p2
          ? renderDualInner()
          : renderElementGlyph(
              element,
              p.glow,
              'w-[64%] h-[64%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]'
            )}
      </div>
    );
  }

  return (
    <div
      className={`${className} ${radiusClass} flex items-center justify-center shrink-0`}
      style={{
        ...dimensionStyle,
        background: `radial-gradient(circle at 35% 30%, ${p.glow}44, ${p.bg} 75%)`,
        border: `2px solid ${p.border}`,
        boxShadow: `0 0 10px ${p.border}55`,
      }}
    >
      {renderElementGlyph(element, p.glow, 'w-[62%] h-[62%]')}
    </div>
  );
};

export const RarityGemIcon: React.FC<{ rarity: RarityTier }> = ({ rarity }) => {
  const styles: Record<
    RarityTier,
    { gem: string; highlight: string; wing: string; border: string }
  > = {
    COMMON: { gem: '#94a3b8', highlight: '#e2e8f0', wing: '#64748b', border: '#cbd5e1' },
    UNCOMMON: { gem: '#22c55e', highlight: '#bbf7d0', wing: '#15803d', border: '#4ade80' },
    RARE: { gem: '#3b82f6', highlight: '#bfdbfe', wing: '#1d4ed8', border: '#60a5fa' },
    EPIC: { gem: '#a855f7', highlight: '#f3e8ff', wing: '#7e22ce', border: '#c084fc' },
    LEGENDARY: { gem: '#a855f7', highlight: '#fef08a', wing: '#f59e0b', border: '#fbbf24' },
  };
  const s = styles[rarity];

  return (
    <svg viewBox="0 0 40 36" className="w-8 h-7 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
      {/* Ornate side wings */}
      <path d="M5 10 L13 14 L12 24 L4 21 Z" fill={s.wing} stroke={s.border} strokeWidth="1.2" />
      <path d="M35 10 L27 14 L28 24 L36 21 Z" fill={s.wing} stroke={s.border} strokeWidth="1.2" />
      {/* Center faceted gem */}
      <polygon points="20,4 30,13 26,29 14,29 10,13" fill={s.gem} stroke={s.border} strokeWidth="1.8" />
      <polygon points="20,7 26,14 20,25 14,14" fill={s.highlight} opacity="0.65" />
    </svg>
  );
};

export const CrestButtonEmblem: React.FC<{
  crestButton: CrestButtonId;
  rarity?: RarityTier;
  sizePx?: number;
  className?: string;
}> = ({ crestButton, rarity = 'COMMON', sizePx = 32, className = '' }) => {
  const rarityTheme = getRarityButtonColors(rarity);
  const isWideWinged =
    crestButton === 'l4-golden-wings' ||
    crestButton === 'l5-battle-crest' ||
    crestButton === 'l3-winged-diamond' ||
    crestButton === 'ef-l4-demon-wings' ||
    crestButton === 'ef-l5-crossed-swords' ||
    crestButton === 'ef-l6-flame-crown' ||
    crestButton === 'fv-l3-winged-prism' ||
    crestButton === 'fv-l4-frost-wings' ||
    crestButton === 'fv-l5-bastion-aegis' ||
    crestButton === 'fv-l6-arctic-crown' ||
    crestButton === 'vr-l3-twin-blades' ||
    crestButton === 'vr-l4-storm-wings' ||
    crestButton === 'vr-l5-rune-ring' ||
    crestButton === 'vr-l6-maelstrom-crown' ||
    crestButton === 'tb-l3-twin-pillars' ||
    crestButton === 'tb-l4-crag-wings' ||
    crestButton === 'tb-l5-monolith-aegis' ||
    crestButton === 'tb-l6-caldera-crown' ||
    crestButton === 'bf-l3-twin-fangs' ||
    crestButton === 'bf-l4-serpent-wings' ||
    crestButton === 'bf-l5-plague-shield' ||
    crestButton === 'bf-l6-venom-crown' ||
    crestButton === 'db-l3-winged-blade' ||
    crestButton === 'db-l4-seraph-wings' ||
    crestButton === 'db-l5-templar-aegis' ||
    crestButton === 'db-l6-solar-crown' ||
    crestButton === 'dw-l3-twin-crescents' ||
    crestButton === 'dw-l4-void-wings' ||
    crestButton === 'dw-l5-nexus-aegis' ||
    crestButton === 'ch-l3-twin-axes' ||
    crestButton === 'ch-l4-demon-wings' ||
    crestButton === 'ch-l5-blood-aegis' ||
    crestButton === 'ch-l6-crimson-crown' ||
    crestButton === 'tm-l3-twin-tridents' ||
    crestButton === 'tm-l4-kraken-fins' ||
    crestButton === 'tm-l5-abyssal-crest' ||
    crestButton === 'tm-l6-ocean-crown' ||
    crestButton === 'zp-l3-twin-arrows' ||
    crestButton === 'zp-l4-falcon-wings' ||
    crestButton === 'zp-l5-storm-aegis' ||
    crestButton === 'zp-l6-tempest-crown' ||
    crestButton === 'gh-l3-twin-fangs' ||
    crestButton === 'gh-l4-spectral-wings' ||
    crestButton === 'gh-l5-nether-shield' ||
    crestButton === 'gh-l6-abyssal-howl-crown' ||
    crestButton === 'iv-l3-twin-hammers' ||
    crestButton === 'iv-l4-steam-wings' ||
    crestButton === 'iv-l5-dreadnought-shield' ||
    crestButton === 'iv-l6-colossus-crown' ||
    crestButton === 'ps-l3-twin-talons' ||
    crestButton === 'ps-l4-phoenix-wings' ||
    crestButton === 'ps-l5-solstice-shield' ||
    crestButton === 'ps-l6-supernova-crown' ||
    crestButton === 'drak-l3-axes' ||
    crestButton === 'drak-l4-wings' ||
    crestButton === 'drak-l5-shield' ||
    crestButton === 'drak-l6-crown' ||
    crestButton === 'val-l3-sanctum' ||
    crestButton === 'val-l4-wings' ||
    crestButton === 'val-l5-shield' ||
    crestButton === 'val-l6-crown' ||
    crestButton === 'umb-l3-spire' ||
    crestButton === 'umb-l4-wings' ||
    crestButton === 'umb-l5-shield' ||
    crestButton === 'umb-l6-crown' ||
    crestButton === 'sylph-l3-prism' ||
    crestButton === 'sylph-l4-wings' ||
    crestButton === 'sylph-l5-shield' ||
    crestButton === 'sylph-l6-crown' ||
    crestButton === 'vorg-l3-scythes' ||
    crestButton === 'vorg-l4-wings' ||
    crestButton === 'vorg-l5-shield' ||
    crestButton === 'vorg-l6-crown' ||
    crestButton === 'astr-l3-orrery' ||
    crestButton === 'astr-l4-wings' ||
    crestButton === 'astr-l5-shield' ||
    crestButton === 'astr-l6-crown' ||
    crestButton === 'mala-l3-maul' ||
    crestButton === 'mala-l4-wings' ||
    crestButton === 'mala-l5-shield' ||
    crestButton === 'mala-l6-crown' ||
    crestButton === 'nyx-l3-daggers' ||
    crestButton === 'nyx-l4-wings' ||
    crestButton === 'nyx-l5-shield' ||
    crestButton === 'nyx-l6-crown' ||
    crestButton === 'thorn-l3-antlers' ||
    crestButton === 'thorn-l4-wings' ||
    crestButton === 'thorn-l5-shield' ||
    crestButton === 'thorn-l6-crown' ||
    crestButton === 'kryo-l3-halberd' ||
    crestButton === 'kryo-l4-wings' ||
    crestButton === 'kryo-l5-shield' ||
    crestButton === 'kryo-l6-crown' ||
    crestButton === 'aure-l3-lion' ||
    crestButton === 'aure-l4-wings' ||
    crestButton === 'aure-l5-shield' ||
    crestButton === 'aure-l6-crown' ||
    crestButton === 'vcal-l3-coils' ||
    crestButton === 'vcal-l4-wings' ||
    crestButton === 'vcal-l5-shield' ||
    crestButton === 'vcal-l6-crown' ||
    crestButton === 'vwng-l3-crescents' ||
    crestButton === 'vwng-l4-wings' ||
    crestButton === 'vwng-l5-shield' ||
    crestButton === 'vwng-l6-crown' ||
    crestButton === 'cind-l3-fangs' ||
    crestButton === 'cind-l4-wings' ||
    crestButton === 'cind-l5-shield' ||
    crestButton === 'cind-l6-crown' ||
    crestButton === 'bslt-l3-monolith' ||
    crestButton === 'bslt-l4-wings' ||
    crestButton === 'bslt-l5-shield' ||
    crestButton === 'bslt-l6-crown' ||
    crestButton === 'slrn-l3-lance' ||
    crestButton === 'slrn-l4-wings' ||
    crestButton === 'slrn-l5-shield' ||
    crestButton === 'slrn-l6-crown' ||
    crestButton === 'plag-l3-vials' ||
    crestButton === 'plag-l4-wings' ||
    crestButton === 'plag-l5-shield' ||
    crestButton === 'plag-l6-crown' ||
    crestButton === 'rftw-l3-hourglass' ||
    crestButton === 'rftw-l4-wings' ||
    crestButton === 'rftw-l5-shield' ||
    crestButton === 'rftw-l6-crown' ||
    crestButton === 'glac-l3-fangs' ||
    crestButton === 'glac-l4-wings' ||
    crestButton === 'glac-l5-shield' ||
    crestButton === 'glac-l6-crown' ||
    crestButton === 'morg-l3-skulls' ||
    crestButton === 'morg-l4-wings' ||
    crestButton === 'morg-l5-shield' ||
    crestButton === 'morg-l6-crown' ||
    crestButton === 'kenj-l3-blades' ||
    crestButton === 'kenj-l4-wings' ||
    crestButton === 'kenj-l5-shield' ||
    crestButton === 'kenj-l6-crown' ||
    crestButton === 'thal-l3-coils' ||
    crestButton === 'thal-l4-wings' ||
    crestButton === 'thal-l5-shield' ||
    crestButton === 'thal-l6-crown' ||
    crestButton === 'vesp-l3-fangs' ||
    crestButton === 'vesp-l4-wings' ||
    crestButton === 'vesp-l5-shield' ||
    crestButton === 'vesp-l6-crown' ||
    crestButton === 'kair-l3-fists' ||
    crestButton === 'kair-l4-wings' ||
    crestButton === 'kair-l5-shield' ||
    crestButton === 'kair-l6-crown' ||
    crestButton === 'ursa-l3-claws' ||
    crestButton === 'ursa-l4-wings' ||
    crestButton === 'ursa-l5-shield' ||
    crestButton === 'ursa-l6-crown' ||
    crestButton === 'rave-l3-cutlasses' ||
    crestButton === 'rave-l4-wings' ||
    crestButton === 'rave-l5-shield' ||
    crestButton === 'rave-l6-crown' ||
    crestButton === 'lumi-l3-lanterns' ||
    crestButton === 'lumi-l4-wings' ||
    crestButton === 'lumi-l5-shield' ||
    crestButton === 'lumi-l6-crown' ||
    crestButton === 'vant-l3-bolts' ||
    crestButton === 'vant-l4-wings' ||
    crestButton === 'vant-l5-shield' ||
    crestButton === 'vant-l6-crown' ||
    crestButton === 'chel-l3-shell' ||
    crestButton === 'chel-l4-wings' ||
    crestButton === 'chel-l5-shield' ||
    crestButton === 'chel-l6-crown' ||
    crestButton === 'kits-l3-tails' ||
    crestButton === 'kits-l4-wings' ||
    crestButton === 'kits-l5-shield' ||
    crestButton === 'kits-l6-crown' ||
    crestButton === 'arac-l3-fangs' ||
    crestButton === 'arac-l4-wings' ||
    crestButton === 'arac-l5-shield' ||
    crestButton === 'arac-l6-crown' ||
    crestButton === 'cele-l3-horn' ||
    crestButton === 'cele-l4-wings' ||
    crestButton === 'cele-l5-shield' ||
    crestButton === 'cele-l6-crown' ||
    crestButton === 'halv-l3-axes' ||
    crestButton === 'halv-l4-wings' ||
    crestButton === 'halv-l5-shield' ||
    crestButton === 'halv-l6-crown' ||
    crestButton === 'sekh-l3-disk' ||
    crestButton === 'sekh-l4-wings' ||
    crestButton === 'sekh-l5-shield' ||
    crestButton === 'sekh-l6-crown' ||
    crestButton === 'myce-l3-cap' ||
    crestButton === 'myce-l4-wings' ||
    crestButton === 'myce-l5-shield' ||
    crestButton === 'myce-l6-crown' ||
    crestButton === 'neph-l3-fin' ||
    crestButton === 'neph-l4-wings' ||
    crestButton === 'neph-l5-shield' ||
    crestButton === 'neph-l6-crown' ||
    crestButton === 'goro-l3-club' ||
    crestButton === 'goro-l4-wings' ||
    crestButton === 'goro-l5-shield' ||
    crestButton === 'goro-l6-crown' ||
    crestButton === 'neri-l3-trident' ||
    crestButton === 'neri-l4-wings' ||
    crestButton === 'neri-l5-shield' ||
    crestButton === 'neri-l6-crown' ||
    crestButton === 'vals-l3-gears' ||
    crestButton === 'vals-l4-wings' ||
    crestButton === 'vals-l5-shield' ||
    crestButton === 'vals-l6-crown' ||
    crestButton === 'uros-l3-coils' ||
    crestButton === 'uros-l4-wings' ||
    crestButton === 'uros-l5-shield' ||
    crestButton === 'uros-l6-crown' ||
    crestButton === 'somn-l3-net' ||
    crestButton === 'somn-l4-wings' ||
    crestButton === 'somn-l5-shield' ||
    crestButton === 'somn-l6-crown' ||
    crestButton === 'antl-l3-antlers' ||
    crestButton === 'antl-l4-wings' ||
    crestButton === 'antl-l5-shield' ||
    crestButton === 'antl-l6-crown' ||
    crestButton === 'kark-l3-claws' ||
    crestButton === 'kark-l4-wings' ||
    crestButton === 'kark-l5-shield' ||
    crestButton === 'kark-l6-crown' ||
    crestButton === 'lili-l3-hex' ||
    crestButton === 'lili-l4-wings' ||
    crestButton === 'lili-l5-shield' ||
    crestButton === 'lili-l6-crown' ||
    crestButton === 'vexh-l3-helm' ||
    crestButton === 'vexh-l4-wings' ||
    crestButton === 'vexh-l5-shield' ||
    crestButton === 'vexh-l6-crown' ||
    crestButton === 'zafi-l3-smoke' ||
    crestButton === 'zafi-l4-wings' ||
    crestButton === 'zafi-l5-shield' ||
    crestButton === 'zafi-l6-crown' ||
    crestButton === 'elka-l3-antlers' ||
    crestButton === 'elka-l4-wings' ||
    crestButton === 'elka-l5-shield' ||
    crestButton === 'elka-l6-crown' ||
    crestButton === 'bris-l3-tusks' ||
    crestButton === 'bris-l4-wings' ||
    crestButton === 'bris-l5-shield' ||
    crestButton === 'bris-l6-crown' ||
    crestButton === 'noct-l3-moon' ||
    crestButton === 'noct-l4-wings' ||
    crestButton === 'noct-l5-shield' ||
    crestButton === 'noct-l6-crown' ||
    crestButton === 'loko-l3-boiler' ||
    crestButton === 'loko-l4-wings' ||
    crestButton === 'loko-l5-shield' ||
    crestButton === 'loko-l6-crown' ||
    crestButton === 'aeri-l3-talons' ||
    crestButton === 'aeri-l4-wings' ||
    crestButton === 'aeri-l5-shield' ||
    crestButton === 'aeri-l6-crown' ||
    crestButton === 'petr-l3-gaze' ||
    crestButton === 'petr-l4-wings' ||
    crestButton === 'petr-l5-shield' ||
    crestButton === 'petr-l6-crown' ||
    crestButton === 'medu-l3-serpents' ||
    crestButton === 'medu-l4-wings' ||
    crestButton === 'medu-l5-shield' ||
    crestButton === 'medu-l6-crown' ||
    crestButton === 'khim-l3-triad' ||
    crestButton === 'khim-l4-wings' ||
    crestButton === 'khim-l5-shield' ||
    crestButton === 'khim-l6-crown' ||
    crestButton === 'alar-l3-mane' ||
    crestButton === 'alar-l4-wings' ||
    crestButton === 'alar-l5-shield' ||
    crestButton === 'alar-l6-crown' ||
    crestButton === 'vekt-l3-blades' ||
    crestButton === 'vekt-l4-wings' ||
    crestButton === 'vekt-l5-shield' ||
    crestButton === 'vekt-l6-crown' ||
    crestButton === 'pris-l3-prism' ||
    crestButton === 'pris-l4-wings' ||
    crestButton === 'pris-l5-shield' ||
    crestButton === 'pris-l6-crown' ||
    crestButton === 'nix-l3-fangs' ||
    crestButton === 'nix-l4-wings' ||
    crestButton === 'nix-l5-shield' ||
    crestButton === 'nix-l6-crown' ||
    crestButton === 'bori-l3-anvil' ||
    crestButton === 'bori-l4-wings' ||
    crestButton === 'bori-l5-shield' ||
    crestButton === 'bori-l6-crown' ||
    crestButton === 'aeli-l3-thorns' ||
    crestButton === 'aeli-l4-wings' ||
    crestButton === 'aeli-l5-shield' ||
    crestButton === 'aeli-l6-crown' ||
    crestButton === 'malc-l3-hex' ||
    crestButton === 'malc-l4-wings' ||
    crestButton === 'malc-l5-shield' ||
    crestButton === 'malc-l6-crown' ||
    crestButton === 'igni-l3-magma' ||
    crestButton === 'igni-l4-wings' ||
    crestButton === 'igni-l5-shield' ||
    crestButton === 'igni-l6-crown';
  const ratio = isWideWinged ? 1.45 : 1.1;
  const width = Math.round(sizePx * ratio);
  const height = sizePx;

  const renderSvg = () => {
    switch (crestButton) {
      case 'l1-iron-shield':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <path
              d="M11 5h22v14.5c0 8.5-5 14.5-11 17.2C16 34 11 28 11 19.5V5z"
              fill="#64748b"
              stroke="#cbd5e1"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M22 6.5v28.6c5-2.4 9-7.6 9-15.1V6.5H22z"
              fill="#334155"
              opacity="0.72"
            />
            <path
              d="M14.5 8.5h15v10.5c0 6.2-3.4 10.6-7.5 12.8-4.1-2.2-7.5-6.6-7.5-12.8V8.5z"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.3"
            />
          </svg>
        );
      case 'l2-hex-plate':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon
              points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5"
              fill="#475569"
              stroke="#cbd5e1"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="22,7.5 33,13.8 33,26.2 22,32.5 11,26.2 11,13.8"
              fill="#64748b"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <polygon points="22,11.5 29,15.5 29,24.5 22,28.5 15,24.5 15,15.5" fill="#1e293b" />
            <polygon points="22,11.5 29,15.5 22,19.5 15,15.5" fill="#94a3b8" opacity="0.45" />
          </svg>
        );
      case 'l3-winged-diamond':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            {/* Gilded left wing */}
            <path
              d="M22 17L4 9l5.5 7L6 19.5l14 4.5z"
              fill="#b45309"
              stroke="#fbbf24"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M20 19L7.5 13l2.5 4 10 3.5z" fill="#fde68a" opacity="0.6" />
            {/* Gilded right wing */}
            <path
              d="M38 17l18-8-5.5 7L54 19.5l-14 4.5z"
              fill="#b45309"
              stroke="#fbbf24"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M40 19l12.5-6-2.5 4-10 3.5z" fill="#fde68a" opacity="0.6" />
            {/* Faceted center diamond */}
            <polygon
              points="30,4 43,20 30,36 17,20"
              fill="#64748b"
              stroke="#e2e8f0"
              strokeWidth="2"
            />
            <polygon points="30,8 39,20 30,32 21,20" fill="#94a3b8" />
            <polygon points="30,8 30,20 21,20" fill="#e2e8f0" opacity="0.7" />
            <polygon points="30,20 39,20 30,32" fill="#334155" opacity="0.85" />
          </svg>
        );
      case 'l4-golden-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            {/* Swept layered golden wings */}
            <path
              d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z"
              fill="#92400e"
              stroke="#fbbf24"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M23 18L8 10l3.5 5L8 18.5l14 3.5z" fill="#f59e0b" opacity="0.8" />
            <path
              d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z"
              fill="#92400e"
              stroke="#fbbf24"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M41 18l15-8-3.5 5 3.5 3.5-14 3.5z" fill="#f59e0b" opacity="0.8" />
            {/* Central steel diamond shield */}
            <path
              d="M32 7l9 9-3 15-6 5-6-5-3-15z"
              fill="#475569"
              stroke="#e2e8f0"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M32 10l5.5 6-2 11.5L32 31V10z" fill="#1e293b" opacity="0.75" />
          </svg>
        );
      case 'l5-battle-crest':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            {/* Tiered armored gold wing plates */}
            <path
              d="M22 14L4 8l3 7.5-3 4 9 3-2 4.5 13 3.5z"
              fill="#78350f"
              stroke="#f59e0b"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M42 14l18-6-3 7.5 3 4-9 3 2 4.5-13 3.5z"
              fill="#78350f"
              stroke="#f59e0b"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M20 15L8 11l3 5.5 9 3z" fill="#fbbf24" opacity="0.85" />
            <path d="M44 15l12-4-3 5.5-9 3z" fill="#fbbf24" opacity="0.85" />
            {/* Heavy beveled battle-shield core */}
            <path
              d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z"
              fill="#475569"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M24 10.5l8-2.2 8 2.2V20c0 5.4-3.6 9.3-8 11.5-4.4-2.2-8-6.1-8-11.5V10.5z"
              fill="#64748b"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <polygon points="32,12 36,19 32,27 28,19" fill="#e2e8f0" opacity="0.8" />
          </svg>
        );
      case 'l6-mythic-starburst':
        return (
          <svg viewBox="0 0 56 48" className="w-full h-full">
            {/* Outer 8-point starburst rays */}
            <polygon
              points="28,2 32.5,14.5 45,8 37.5,20 53,24 37.5,28 45,40 32.5,33.5 28,46 23.5,33.5 11,40 18.5,28 3,24 18.5,20 11,8 23.5,14.5"
              fill="#475569"
              stroke="#cbd5e1"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Inner gilded steel ring star */}
            <polygon
              points="28,9 32,18 41,15 35,24 41,33 32,30 28,39 24,30 15,33 21,24 15,15 24,18"
              fill="#94a3b8"
              stroke="#f1f5f9"
              strokeWidth="1"
            />
            {/* Luminous sapphire diamond gem core */}
            <polygon
              points="28,15 34.5,24 28,33 21.5,24"
              fill="#38bdf8"
              stroke="#e0f2fe"
              strokeWidth="1.4"
            />
            <polygon points="28,17.5 31.5,24 28,30.5 24.5,24" fill="#bae6fd" opacity="0.88" />
          </svg>
        );
      case 'ef-l1-riveted-square':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <rect
              x="5"
              y="5"
              width="30"
              height="30"
              rx="3"
              fill="#57534e"
              stroke="#d6d3d1"
              strokeWidth="2.1"
            />
            <rect
              x="8.5"
              y="8.5"
              width="23"
              height="23"
              rx="1.5"
              fill="#3f3b37"
              stroke="#78716c"
              strokeWidth="1.1"
            />
            <circle cx="11.5" cy="11.5" r="1.7" fill="#d6d3d1" />
            <circle cx="28.5" cy="11.5" r="1.7" fill="#d6d3d1" />
            <circle cx="11.5" cy="28.5" r="1.7" fill="#d6d3d1" />
            <circle cx="28.5" cy="28.5" r="1.7" fill="#d6d3d1" />
          </svg>
        );
      case 'ef-l2-faceted-shield':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <path
              d="M10 4h24v15c0 8.8-5.4 14.8-12 17.5C15.4 33.8 10 27.8 10 19V4z"
              fill="#6c6660"
              stroke="#d6d3d1"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M22 5.5v29.3c5.3-2.4 9.5-7.8 9.5-15.4V5.5H22z" fill="#3b3733" opacity="0.78" />
            <path
              d="M14 8h16v10.5c0 6.2-3.6 10.6-8 12.8-4.4-2.2-8-6.6-8-12.8V8z"
              fill="none"
              stroke="#a8a29e"
              strokeWidth="1.2"
            />
          </svg>
        );
      case 'ef-l3-inverted-delta':
        return (
          <svg viewBox="0 0 46 40" className="w-full h-full">
            <polygon
              points="4,6 42,6 23,36"
              fill="#57534e"
              stroke="#e7e5e4"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <polygon
              points="11,10 35,10 23,29"
              fill="#292524"
              stroke="#a8a29e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <polygon points="16,13 30,13 23,24" fill="#78716c" />
          </svg>
        );
      case 'ef-l4-demon-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            {/* Scalloped bat wings */}
            <path
              d="M27 17 C19 9, 9 7, 3 12 C8 15, 9 20, 6 26 C12 24, 17 26, 22 30 L28 24 Z"
              fill="#44403c"
              stroke="#d6d3d1"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M37 17 C45 9, 55 7, 61 12 C56 15, 55 20, 58 26 C52 24, 47 26, 42 30 L36 24 Z"
              fill="#44403c"
              stroke="#d6d3d1"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Horned center skull/shield boss */}
            <path
              d="M27 11 L29 16 L32 14 L35 16 L37 11 L36 24 L32 32 L28 24 Z"
              fill="#78716c"
              stroke="#f5f5f4"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'ef-l5-crossed-swords':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            {/* Twin crossed longswords behind shield */}
            <line x1="10" y1="6" x2="54" y2="34" stroke="#e7e5e4" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="54" y1="6" x2="10" y2="34" stroke="#e7e5e4" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="12" y1="30" x2="18" y2="36" stroke="#a8a29e" strokeWidth="2.2" />
            <line x1="52" y1="30" x2="46" y2="36" stroke="#a8a29e" strokeWidth="2.2" />
            {/* Central steel heater shield */}
            <path
              d="M21 7h22v12.5c0 7.6-4.8 12.8-11 15.5-6.2-2.7-11-7.9-11-15.5V7z"
              fill="#57534e"
              stroke="#f5f5f4"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M32 9v23.5c4.6-2.2 8-6.4 8-12.5V9H32z" fill="#292524" opacity="0.72" />
          </svg>
        );
      case 'ef-l6-flame-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            {/* Spiked dragon-wing crown rays */}
            <polygon
              points="32,2 37,13 48,6 44,18 60,15 47,26 52,35 38,32 32,42 26,32 12,35 17,26 4,15 20,18 16,6 27,13"
              fill="#686058"
              stroke="#f5f5f4"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon
              points="32,8 36,18 45,16 39,25 32,36 25,25 19,16 28,18"
              fill="#a8a29e"
              stroke="#292524"
              strokeWidth="1.1"
            />
            <polygon points="32,14 36,22 32,30 28,22" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
          </svg>
        );
      case 'fv-l1-shard':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon
              points="10,6 34,6 38,16 22,36 6,16"
              fill="#223348"
              stroke="#93c5fd"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <polygon points="22,9 29,19 22,31 15,19" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
            <polygon points="22,9 22,31 15,19" fill="#bae6fd" opacity="0.65" />
          </svg>
        );
      case 'fv-l2-rune-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon
              points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5"
              fill="#1c2c40"
              stroke="#bae6fd"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="22,8 32,14 32,26 22,32 12,26 12,14"
              fill="#0f1b29"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <path d="M22 10v20M14 15l16 10M30 15L14 25" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="22" cy="20" r="3" fill="#38bdf8" />
          </svg>
        );
      case 'fv-l3-winged-prism':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 9l5.5 7L6 19.5l14 4.5z" fill="#2c445e" stroke="#bae6fd" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-8-5.5 7L54 19.5l-14 4.5z" fill="#2c445e" stroke="#bae6fd" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,3 42,20 30,37 18,20" fill="#1b3048" stroke="#e0f2fe" strokeWidth="1.9" />
            <polygon points="30,8 37,20 30,32 23,20" fill="#38bdf8" />
            <polygon points="30,8 30,20 23,20" fill="#e0f2fe" opacity="0.72" />
          </svg>
        );
      case 'fv-l4-frost-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#24384f" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#24384f" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M22 18L8 10l4 5-3 3.5 13 3.5z" fill="#7dd3fc" opacity="0.65" />
            <path d="M42 18l14-8-4 5 3 3.5-13 3.5z" fill="#7dd3fc" opacity="0.65" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#16273b" stroke="#e0f2fe" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#38bdf8" />
          </svg>
        );
      case 'fv-l5-bastion-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#1d3047" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#1d3047" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#1e3148" stroke="#e0f2fe" strokeWidth="2" strokeLinejoin="round" />
            <path d="M25 11l7-2 7 2v9c0 5-3.2 8.8-7 11-3.8-2.2-7-6-7-11v-9z" fill="#0d1826" stroke="#38bdf8" strokeWidth="1.2" />
            <polygon points="32,12 36,19 32,27 28,19" fill="#7dd3fc" />
          </svg>
        );
      case 'fv-l6-arctic-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon
              points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12"
              fill="#1b2d42"
              stroke="#f0f9ff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon points="32,7 37,17 47,16 40,25 32,36 24,25 17,16 27,17" fill="#2d4c6b" stroke="#bae6fd" strokeWidth="1.1" />
            <polygon points="32,12 37,22 32,32 27,22" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.1" />
            <polygon points="32,15 34.5,22 32,29 29.5,22" fill="#e0f2fe" />
          </svg>
        );
      case 'vr-l1-spark':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon
              points="22,4 38,20 22,36 6,20"
              fill="#1b2942"
              stroke="#7dd3fc"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <polygon points="24,10 15,21 21,21 19,30 29,19 23,19" fill="#fbbf24" stroke="#ffffff" strokeWidth="0.9" />
          </svg>
        );
      case 'vr-l2-chevron':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <path
              d="M9 6h26v13c0 8.5-5.8 14.5-13 17.5C14.8 33.5 9 27.5 9 19V6z"
              fill="#1e2d48"
              stroke="#bae6fd"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="22,10 31,18 22,29 13,18" fill="#0d1729" stroke="#38bdf8" strokeWidth="1.2" />
            <polygon points="22,13 26,18 22,25 18,18" fill="#fbbf24" />
          </svg>
        );
      case 'vr-l3-twin-blades':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 8l6 8-4 4 14 4.5z" fill="#233757" stroke="#7dd3fc" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-9-6 8 4 4-14 4.5z" fill="#233757" stroke="#7dd3fc" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 41,20 30,36 19,20" fill="#16253e" stroke="#e0f2fe" strokeWidth="1.9" />
            <polygon points="32,10 24,20 29,20 27,29 36,19 31,19" fill="#fbbf24" />
          </svg>
        );
      case 'vr-l4-storm-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#1e2f4d" stroke="#7dd3fc" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#1e2f4d" stroke="#7dd3fc" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M22 18L8 10l4 5-3 3.5 13 3.5z" fill="#fbbf24" opacity="0.72" />
            <path d="M42 18l14-8-4 5 3 3.5-13 3.5z" fill="#fbbf24" opacity="0.72" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#132138" stroke="#e0f2fe" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#38bdf8" />
          </svg>
        );
      case 'vr-l5-rune-ring':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#1c2c47" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#1c2c47" stroke="#bae6fd" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#1b2b45" stroke="#e0f2fe" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="19" r="7" fill="#0d1729" stroke="#fbbf24" strokeWidth="1.3" />
            <polygon points="33,13 28,20 31.5,20 30,26 36,18.5 32.5,18.5" fill="#38bdf8" />
          </svg>
        );
      // Terrabane Crest Buttons
      case 'tb-l1-stone-tablet':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <rect x="8" y="5" width="28" height="30" rx="3" fill="#47382b" stroke="#fcd34d" strokeWidth="2" />
            <polygon points="22,11 30,20 22,29 14,20" fill="#f59e0b" stroke="#fffbeb" strokeWidth="1.2" />
          </svg>
        );
      case 'tb-l2-magma-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5" fill="#3d3024" stroke="#fde68a" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="22,9 31,14.5 31,25.5 22,31 13,25.5 13,14.5" fill="#1c150f" stroke="#f59e0b" strokeWidth="1.3" />
            <polygon points="22,13 27,20 22,27 17,20" fill="#fbbf24" />
          </svg>
        );
      case 'tb-l3-twin-pillars':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 9l5.5 7L6 19.5l14 4.5z" fill="#4f3e2f" stroke="#fcd34d" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-8-5.5 7L54 19.5l-14 4.5z" fill="#4f3e2f" stroke="#fcd34d" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 42,20 30,36 18,20" fill="#2e241b" stroke="#fef08a" strokeWidth="1.9" />
            <polygon points="30,10 36,20 30,30 24,20" fill="#f59e0b" />
          </svg>
        );
      case 'tb-l4-crag-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#453628" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#453628" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#291f17" stroke="#fef3c7" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#f59e0b" />
          </svg>
        );
      case 'tb-l5-monolith-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#403224" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#403224" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#33271c" stroke="#fef3c7" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#f97316" stroke="#fde68a" strokeWidth="1" />
          </svg>
        );
      case 'tb-l6-caldera-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#382a1e" stroke="#fffbeb" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#f97316" stroke="#fef08a" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      // Blightfang Crest Buttons
      case 'bf-l1-drop':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <circle cx="22" cy="20" r="15" fill="#13291d" stroke="#4ade80" strokeWidth="2.1" />
            <path d="M22 9 C27 16, 30 20, 30 24 A8 8 0 0 1 14 24 C14 20, 17 16, 22 9 Z" fill="#22c55e" stroke="#dcfce7" strokeWidth="1.1" />
          </svg>
        );
      case 'bf-l2-viper-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5" fill="#12261b" stroke="#86efac" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="22,9 31,14.5 31,25.5 22,31 13,25.5 13,14.5" fill="#09140e" stroke="#22c55e" strokeWidth="1.2" />
            <polygon points="18,14 22,26 26,14 22,19" fill="#4ade80" />
          </svg>
        );
      case 'bf-l3-twin-fangs':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 8l6 8-4 4 14 4.5z" fill="#173323" stroke="#86efac" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-9-6 8 4 4-14 4.5z" fill="#173323" stroke="#86efac" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 41,20 30,36 19,20" fill="#0e2116" stroke="#bbf7d0" strokeWidth="1.9" />
            <polygon points="30,10 35,20 30,30 25,20" fill="#22c55e" />
          </svg>
        );
      case 'bf-l4-serpent-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#152c1f" stroke="#86efac" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#152c1f" stroke="#86efac" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#0c1c13" stroke="#dcfce7" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#4ade80" />
          </svg>
        );
      case 'bf-l5-plague-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#14291d" stroke="#bbf7d0" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#14291d" stroke="#bbf7d0" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#0f2117" stroke="#dcfce7" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1" />
          </svg>
        );
      case 'bf-l6-venom-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#112419" stroke="#ecfdf5" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#22c55e" stroke="#dcfce7" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      // Dawnblade Crest Buttons
      case 'db-l1-sun-crest':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <circle cx="22" cy="20" r="15" fill="#423312" stroke="#fde047" strokeWidth="2.1" />
            <polygon points="22,8 25,16 33,20 25,24 22,32 19,24 11,20 19,16" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'db-l2-radiant-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5" fill="#4a3915" stroke="#fef08a" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="22,9 31,14.5 31,25.5 22,31 13,25.5 13,14.5" fill="#241b09" stroke="#facc15" strokeWidth="1.3" />
            <polygon points="22,12 27,20 22,28 17,20" fill="#fef08a" />
          </svg>
        );
      case 'db-l3-winged-blade':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 8l6 8-4 4 14 4.5z" fill="#5c471b" stroke="#fef08a" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-9-6 8 4 4-14 4.5z" fill="#5c471b" stroke="#fef08a" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 41,20 30,36 19,20" fill="#33270d" stroke="#ffffff" strokeWidth="1.9" />
            <polygon points="30,10 35,20 30,30 25,20" fill="#facc15" />
          </svg>
        );
      case 'db-l4-seraph-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#574318" stroke="#fef08a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#574318" stroke="#fef08a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#2e230b" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#fef08a" />
          </svg>
        );
      case 'db-l5-templar-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#4f3d16" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#4f3d16" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#382b0f" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'db-l6-solar-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#4a3813" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      // Duskweaver Crest Buttons
      case 'dw-l1-void-orb':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <circle cx="22" cy="20" r="15" fill="#231942" stroke="#c084fc" strokeWidth="2.1" />
            <circle cx="20" cy="20" r="7.5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />
            <circle cx="24" cy="18" r="5" fill="#170f2e" />
          </svg>
        );
      case 'dw-l2-astral-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5" fill="#211740" stroke="#ddd6fe" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="22,9 31,14.5 31,25.5 22,31 13,25.5 13,14.5" fill="#120c24" stroke="#a855f7" strokeWidth="1.3" />
            <circle cx="22" cy="20" r="4" fill="#c084fc" />
          </svg>
        );
      case 'dw-l3-twin-crescents':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 8l6 8-4 4 14 4.5z" fill="#2b1f52" stroke="#ddd6fe" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-9-6 8 4 4-14 4.5z" fill="#2b1f52" stroke="#ddd6fe" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 41,20 30,36 19,20" fill="#181030" stroke="#f3e8ff" strokeWidth="1.9" />
            <polygon points="30,10 35,20 30,30 25,20" fill="#c084fc" />
          </svg>
        );
      case 'dw-l4-void-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#261a4a" stroke="#ddd6fe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#261a4a" stroke="#ddd6fe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#160e2e" stroke="#f3e8ff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#c084fc" />
          </svg>
        );
      case 'dw-l5-nexus-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#221742" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#221742" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#170f2e" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="32" cy="19" r="6" fill="#0d081c" stroke="#c084fc" strokeWidth="1.4" />
            <circle cx="32" cy="19" r="2.5" fill="#f3e8ff" />
          </svg>
        );
      case 'dw-l6-eclipse-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#1e133b" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      // Crimsonhorn Crest Buttons
      case 'ch-l1-blood-diamond':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 38,20 22,36 6,20" fill="#381216" stroke="#f87171" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill="#ef4444" stroke="#fee2e2" strokeWidth="1" />
          </svg>
        );
      case 'ch-l2-iron-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11.5 37,28.5 22,37 7,28.5 7,11.5" fill="#3b1317" stroke="#fca5a5" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="22,9 31,14.5 31,25.5 22,31 13,25.5 13,14.5" fill="#1c080a" stroke="#ef4444" strokeWidth="1.3" />
            <polygon points="22,12 27,20 22,28 17,20" fill="#f87171" />
          </svg>
        );
      case 'ch-l3-twin-axes':
        return (
          <svg viewBox="0 0 60 40" className="w-full h-full">
            <path d="M22 17L4 8l6 8-4 4 14 4.5z" fill="#47161b" stroke="#fca5a5" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M38 17l18-9-6 8 4 4-14 4.5z" fill="#47161b" stroke="#fca5a5" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="30,4 41,20 30,36 19,20" fill="#290b0e" stroke="#fee2e2" strokeWidth="1.9" />
            <polygon points="30,10 35,20 30,30 25,20" fill="#ef4444" />
          </svg>
        );
      case 'ch-l4-demon-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#401418" stroke="#fca5a5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#401418" stroke="#fca5a5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#24090c" stroke="#fee2e2" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#ef4444" />
          </svg>
        );
      case 'ch-l5-blood-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#3b1216" stroke="#fecaca" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#3b1216" stroke="#fecaca" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#290a0d" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#ef4444" stroke="#fee2e2" strokeWidth="1" />
          </svg>
        );
      case 'ch-l6-crimson-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#330e12" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'tm-l1-pearl':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="14" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="2.2" />
            <circle cx="18" cy="18" r="9" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1.4" />
            <circle cx="15" cy="15" r="3" fill="#ffffff" opacity="0.8" />
          </svg>
        );
      case 'tm-l2-coral-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#082f49" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 30,15 30,25 20,31 10,25 10,15" fill="#0369a1" stroke="#bae6fd" strokeWidth="1.2" />
          </svg>
        );
      case 'tm-l3-twin-tridents':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M16 4l6 14-6 14-4-14zM48 4l6 14-6 14-4-14z" fill="#075985" stroke="#7dd3fc" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="32" cy="18" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          </svg>
        );
      case 'tm-l4-kraken-fins':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#083344" stroke="#67e8f9" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#083344" stroke="#67e8f9" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#032b38" stroke="#e0f2fe" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#06b6d4" />
          </svg>
        );
      case 'tm-l5-abyssal-crest':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#062e3d" stroke="#cffafe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#062e3d" stroke="#cffafe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#021f2b" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1" />
          </svg>
        );
      case 'tm-l6-ocean-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#031e33" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'zp-l1-arrowhead':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <polygon points="18,3 32,29 18,23 4,29" fill="#0f766e" stroke="#5eead4" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="18,9 26,24 18,20 10,24" fill="#042f2e" stroke="#ccfbf1" strokeWidth="1.2" />
          </svg>
        );
      case 'zp-l2-storm-chevron':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,4 36,18 28,34 20,28 12,34 4,18" fill="#115e59" stroke="#2dd4bf" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,10 30,19 25,30 20,25 15,30 10,19" fill="#042f2e" stroke="#99f6e4" strokeWidth="1.2" />
          </svg>
        );
      case 'zp-l3-twin-arrows':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M16 6l8 12-8 12-4-12zM48 6l8 12-8 12-4-12z" fill="#0f766e" stroke="#5eead4" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#042f2e" stroke="#2dd4bf" strokeWidth="2" />
            <polygon points="32,10 37,18 32,26 27,18" fill="#14b8a6" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'zp-l4-falcon-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#063e39" stroke="#99f6e4" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#063e39" stroke="#99f6e4" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#022c22" stroke="#f0fdfa" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#2dd4bf" />
          </svg>
        );
      case 'zp-l5-storm-aegis':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#083833" stroke="#ccfbf1" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#083833" stroke="#ccfbf1" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#022c22" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#0d9488" stroke="#f0fdfa" strokeWidth="1" />
          </svg>
        );
      case 'zp-l6-tempest-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#022c22" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#0d9488" stroke="#99f6e4" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'gh-l1-claw':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="14" fill="#3b0764" stroke="#c084fc" strokeWidth="2.2" />
            <polygon points="18,6 23,20 18,28 13,20" fill="#7e22ce" stroke="#f3e8ff" strokeWidth="1.2" />
          </svg>
        );
      case 'gh-l2-wolf-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#1e0338" stroke="#a855f7" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.2" />
          </svg>
        );
      case 'gh-l3-twin-fangs':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M16 4l6 14-6 14-4-14zM48 4l6 14-6 14-4-14z" fill="#581c87" stroke="#c084fc" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#1e0338" stroke="#a855f7" strokeWidth="2" />
            <polygon points="32,9 37,18 32,27 27,18" fill="#9333ea" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'gh-l4-spectral-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#2d0a4e" stroke="#d8b4fe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#2d0a4e" stroke="#d8b4fe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#140224" stroke="#faf5ff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#9333ea" />
          </svg>
        );
      case 'gh-l5-nether-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#24073e" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#24073e" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#140224" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#7e22ce" stroke="#faf5ff" strokeWidth="1" />
          </svg>
        );
      case 'gh-l6-abyssal-howl-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#140224" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#7e22ce" stroke="#d8b4fe" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'iv-l1-iron-cog':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="14" fill="#78350f" stroke="#fbbf24" strokeWidth="2.2" />
            <circle cx="18" cy="18" r="8" fill="#291002" stroke="#fde68a" strokeWidth="1.4" />
          </svg>
        );
      case 'iv-l2-forge-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#291002" stroke="#f59e0b" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#92400e" stroke="#fef3c7" strokeWidth="1.2" />
          </svg>
        );
      case 'iv-l3-twin-hammers':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M16 6l8 12-8 12-4-12zM48 6l8 12-8 12-4-12z" fill="#78350f" stroke="#fbbf24" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#291002" stroke="#f59e0b" strokeWidth="2" />
            <rect x="27" y="13" width="10" height="10" fill="#b45309" stroke="#ffffff" strokeWidth="1.2" />
          </svg>
        );
      case 'iv-l4-steam-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#3d1e07" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#3d1e07" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#1a0800" stroke="#fef3c7" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#d97706" />
          </svg>
        );
      case 'iv-l5-dreadnought-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#3b1a03" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#3b1a03" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#1a0800" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#b45309" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'iv-l6-colossus-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#1a0800" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#b45309" stroke="#fde68a" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'ps-l1-flame-drop':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path d="M18 4C14 12 8 18 8 24a10 10 0 0 0 20 0c0-6-6-12-10-20z" fill="#9a3412" stroke="#fdba74" strokeWidth="2.2" />
            <path d="M18 10c-2.5 5-6 9-6 13a6 6 0 0 0 12 0c0-4-3.5-8-6-13z" fill="#ea580c" stroke="#fff7ed" strokeWidth="1.2" />
          </svg>
        );
      case 'ps-l2-cinder-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#431407" stroke="#fb923c" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#c2410c" stroke="#fed7aa" strokeWidth="1.2" />
          </svg>
        );
      case 'ps-l3-twin-talons':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M16 4l6 14-6 14-4-14zM48 4l6 14-6 14-4-14z" fill="#9a3412" stroke="#fdba74" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#431407" stroke="#fb923c" strokeWidth="2" />
            <polygon points="32,8 37,18 32,28 27,18" fill="#ea580c" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'ps-l4-phoenix-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#4e1709" stroke="#fed7aa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#4e1709" stroke="#fed7aa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#2d0b04" stroke="#fff7ed" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#f97316" />
          </svg>
        );
      case 'ps-l5-solstice-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#421206" stroke="#ffedd5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#421206" stroke="#ffedd5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#2d0b04" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#ea580c" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'ps-l6-supernova-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#2d0b04" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'drak-l1-gem':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="13" fill="#7c2d12" stroke="#fb923c" strokeWidth="2.2" />
            <polygon points="18,8 25,18 18,28 11,18" fill="#ea580c" stroke="#ffedd5" strokeWidth="1.2" />
          </svg>
        );
      case 'drak-l2-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#450a0a" stroke="#f97316" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#b91c1c" stroke="#fed7aa" strokeWidth="1.2" />
          </svg>
        );
      case 'drak-l3-axes':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M14 5l8 13-8 13-5-13zM50 5l8 13-8 13-5-13z" fill="#7c2d12" stroke="#fdba74" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <polygon points="32,8 37,18 32,28 27,18" fill="#ea580c" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'drak-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#7c2d12" stroke="#fed7aa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#7c2d12" stroke="#fed7aa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#450a0a" stroke="#fff7ed" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#ea580c" />
          </svg>
        );
      case 'drak-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#450a0a" stroke="#ffedd5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#450a0a" stroke="#ffedd5" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#290704" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#dc2626" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'drak-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#290704" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#dc2626" stroke="#fed7aa" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'val-l1-gem':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="13" fill="#854d0e" stroke="#fde047" strokeWidth="2.2" />
            <polygon points="18,8 25,18 18,28 11,18" fill="#eab308" stroke="#fefce8" strokeWidth="1.2" />
          </svg>
        );
      case 'val-l2-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#422006" stroke="#facc15" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#ca8a04" stroke="#fef9c3" strokeWidth="1.2" />
          </svg>
        );
      case 'val-l3-sanctum':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M14 5l8 13-8 13-5-13zM50 5l8 13-8 13-5-13z" fill="#854d0e" stroke="#fef08a" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#422006" stroke="#facc15" strokeWidth="2" />
            <polygon points="32,8 37,18 32,28 27,18" fill="#eab308" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'val-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#854d0e" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#854d0e" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#422006" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#eab308" />
          </svg>
        );
      case 'val-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#422006" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#422006" stroke="#fef9c3" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#291804" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#ca8a04" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'val-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#291804" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#eab308" stroke="#fef9c3" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'umb-l1-gem':
        return (
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="13" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.2" />
            <polygon points="18,8 25,18 18,28 11,18" fill="#7e22ce" stroke="#f3e8ff" strokeWidth="1.2" />
          </svg>
        );
      case 'umb-l2-hex':
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,9 29,15 29,25 20,31 11,25 11,15" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="1.2" />
          </svg>
        );
      case 'umb-l3-spire':
        return (
          <svg viewBox="0 0 64 36" className="w-full h-full">
            <path d="M14 5l8 13-8 13-5-13zM50 5l8 13-8 13-5-13z" fill="#4c1d95" stroke="#d8b4fe" strokeWidth="1.3" />
            <circle cx="32" cy="18" r="11" fill="#2e1065" stroke="#c084fc" strokeWidth="2" />
            <polygon points="32,8 37,18 32,28 27,18" fill="#9333ea" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'umb-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#4c1d95" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#4c1d95" stroke="#e9d5ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#2e1065" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#9333ea" />
          </svg>
        );
      case 'umb-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#2e1065" stroke="#f3e8ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#2e1065" stroke="#f3e8ff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#180833" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#7e22ce" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'umb-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#180833" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#7e22ce" stroke="#f3e8ff" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'sylph-l1-gem':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 36,15 31,34 13,34 8,15" fill="#0f766e" stroke="#5eead4" strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="22" cy="20" r="6" fill="#2dd4bf" stroke="#f0fdfa" strokeWidth="1.2" />
          </svg>
        );
      case 'sylph-l2-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11 37,29 22,37 7,29 7,11" fill="#042f2e" stroke="#99f6e4" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill="#14b8a6" />
          </svg>
        );
      case 'sylph-l3-prism':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M10 30L22 7l7 5-13 21z" fill="#0f766e" stroke="#ccfbf1" strokeWidth="1.4" />
            <path d="M54 30L42 7l-7 5 13 21z" fill="#0f766e" stroke="#ccfbf1" strokeWidth="1.4" />
            <polygon points="32,7 41,20 32,34 23,20" fill="#042f2e" stroke="#5eead4" strokeWidth="1.7" />
            <circle cx="32" cy="20" r="3.6" fill="#99f6e4" />
          </svg>
        );
      case 'sylph-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#115e59" stroke="#ccfbf1" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#115e59" stroke="#ccfbf1" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#042f2e" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#2dd4bf" />
          </svg>
        );
      case 'sylph-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#0f766e" stroke="#f0fdfa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#0f766e" stroke="#f0fdfa" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#042f2e" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#14b8a6" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'sylph-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#042f2e" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#0d9488" stroke="#f0fdfa" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'vorg-l1-gem':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 36,15 31,34 13,34 8,15" fill="#14532d" stroke="#4ade80" strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="22" cy="20" r="6" fill="#22c55e" stroke="#dcfce7" strokeWidth="1.2" />
          </svg>
        );
      case 'vorg-l2-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11 37,29 22,37 7,29 7,11" fill="#052e16" stroke="#86efac" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill="#16a34a" />
          </svg>
        );
      case 'vorg-l3-scythes':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M10 30L22 7l7 5-13 21z" fill="#15803d" stroke="#bbf7d0" strokeWidth="1.4" />
            <path d="M54 30L42 7l-7 5 13 21z" fill="#15803d" stroke="#bbf7d0" strokeWidth="1.4" />
            <polygon points="32,7 41,20 32,34 23,20" fill="#052e16" stroke="#4ade80" strokeWidth="1.7" />
            <circle cx="32" cy="20" r="3.6" fill="#86efac" />
          </svg>
        );
      case 'vorg-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#166534" stroke="#bbf7d0" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#166534" stroke="#bbf7d0" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#052e16" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#22c55e" />
          </svg>
        );
      case 'vorg-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#14532d" stroke="#dcfce7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#14532d" stroke="#dcfce7" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#052e16" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#16a34a" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'vorg-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#052e16" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#15803d" stroke="#dcfce7" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'astr-l1-gem':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 36,15 31,34 13,34 8,15" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="22" cy="20" r="6" fill="#3b82f6" stroke="#dbeafe" strokeWidth="1.2" />
          </svg>
        );
      case 'astr-l2-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11 37,29 22,37 7,29 7,11" fill="#0f172a" stroke="#93c5fd" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill="#2563eb" />
          </svg>
        );
      case 'astr-l3-orrery':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M10 30L22 7l7 5-13 21z" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="1.4" />
            <path d="M54 30L42 7l-7 5 13 21z" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="1.4" />
            <polygon points="32,7 41,20 32,34 23,20" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.7" />
            <circle cx="32" cy="20" r="3.6" fill="#93c5fd" />
          </svg>
        );
      case 'astr-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#1e40af" stroke="#bfdbfe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#1e40af" stroke="#bfdbfe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#0f172a" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#3b82f6" />
          </svg>
        );
      case 'astr-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#1e3a8a" stroke="#dbeafe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#1e3a8a" stroke="#dbeafe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#0f172a" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#2563eb" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'astr-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#1d4ed8" stroke="#dbeafe" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'mala-l1-gem':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 36,15 31,34 13,34 8,15" fill="#7f1d1d" stroke="#f87171" strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="22" cy="20" r="6" fill="#ef4444" stroke="#fee2e2" strokeWidth="1.2" />
          </svg>
        );
      case 'mala-l2-hex':
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11 37,29 22,37 7,29 7,11" fill="#450a0a" stroke="#fca5a5" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill="#dc2626" />
          </svg>
        );
      case 'mala-l3-maul':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M10 30L22 7l7 5-13 21z" fill="#b91c1c" stroke="#fecaca" strokeWidth="1.4" />
            <path d="M54 30L42 7l-7 5 13 21z" fill="#b91c1c" stroke="#fecaca" strokeWidth="1.4" />
            <polygon points="32,7 41,20 32,34 23,20" fill="#450a0a" stroke="#f87171" strokeWidth="1.7" />
            <circle cx="32" cy="20" r="3.6" fill="#fca5a5" />
          </svg>
        );
      case 'mala-l4-wings':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill="#991b1b" stroke="#fecaca" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill="#991b1b" stroke="#fecaca" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill="#450a0a" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill="#ef4444" />
          </svg>
        );
      case 'mala-l5-shield':
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill="#7f1d1d" stroke="#fee2e2" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill="#7f1d1d" stroke="#fee2e2" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill="#450a0a" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill="#dc2626" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'mala-l6-crown':
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill="#450a0a" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill="#b91c1c" stroke="#fee2e2" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      case 'nyx-l1-gem':
      case 'thorn-l1-gem':
      case 'kryo-l1-gem':
      case 'aure-l1-gem':
      case 'vcal-l1-gem':
      case 'vwng-l1-gem':
      case 'cind-l1-gem':
      case 'bslt-l1-gem':
      case 'slrn-l1-gem':
      case 'plag-l1-gem':
      case 'rftw-l1-gem':
      case 'glac-l1-gem':
      case 'morg-l1-gem':
      case 'kenj-l1-gem':
      case 'thal-l1-gem':
      case 'vesp-l1-gem':
      case 'kair-l1-gem':
      case 'ursa-l1-gem':
      case 'rave-l1-gem':
      case 'lumi-l1-gem':
      case 'vant-l1-gem':
      case 'chel-l1-gem':
      case 'kits-l1-gem':
      case 'arac-l1-gem':
      case 'cele-l1-gem':
      case 'halv-l1-gem':
      case 'sekh-l1-gem':
      case 'myce-l1-gem':
      case 'neph-l1-gem':
      case 'goro-l1-gem':
      case 'neri-l1-gem':
      case 'vals-l1-gem':
      case 'uros-l1-gem':
      case 'somn-l1-gem':
      case 'antl-l1-gem':
      case 'kark-l1-gem':
      case 'lili-l1-gem':
      case 'vexh-l1-gem':
      case 'zafi-l1-gem':
      case 'elka-l1-gem':
      case 'bris-l1-gem':
      case 'noct-l1-gem':
      case 'loko-l1-gem':
      case 'aeri-l1-gem':
      case 'petr-l1-gem':
      case 'medu-l1-gem':
      case 'khim-l1-gem':
      case 'alar-l1-gem':
      case 'vekt-l1-gem':
      case 'pris-l1-gem':
      case 'nix-l1-gem':
      case 'bori-l1-gem':
      case 'aeli-l1-gem':
      case 'malc-l1-gem':
      case 'igni-l1-gem': {
        const gFill = crestButton.startsWith('nyx') ? '#581c87' : crestButton.startsWith('thorn') ? '#065f46' : crestButton.startsWith('kryo') ? '#155e75' : crestButton.startsWith('aure') ? '#854d0e' : crestButton.startsWith('vcal') ? '#1e3a8a' : crestButton.startsWith('vwng') ? '#4c1d95' : crestButton.startsWith('cind') ? '#9a3412' : crestButton.startsWith('bslt') ? '#78350f' : crestButton.startsWith('slrn') ? '#854d0e' : crestButton.startsWith('rftw') ? '#0c4a6e' : crestButton.startsWith('glac') ? '#155e75' : crestButton.startsWith('morg') ? '#3b0764' : crestButton.startsWith('kenj') ? '#0c2a4d' : crestButton.startsWith('thal') ? '#115e59' : crestButton.startsWith('vesp') ? '#881337' : crestButton.startsWith('kair') ? '#92400e' : crestButton.startsWith('ursa') ? '#14532d' : crestButton.startsWith('rave') ? '#155e75' : crestButton.startsWith('lumi') ? '#854d0e' : crestButton.startsWith('vant') ? '#9a3412' : crestButton.startsWith('chel') ? '#075985' : crestButton.startsWith('kits') ? '#5b21b6' : crestButton.startsWith('arac') ? '#581c87' : crestButton.startsWith('cele') ? '#b45309' : crestButton.startsWith('halv') ? '#9a3412' : crestButton.startsWith('sekh') ? '#92400e' : crestButton.startsWith('myce') ? '#86198f' : crestButton.startsWith('neph') ? '#3730a3' : crestButton.startsWith('goro') ? '#991b1b' : crestButton.startsWith('neri') ? '#075985' : crestButton.startsWith('vals') ? '#be185d' : crestButton.startsWith('uros') ? '#3f6212' : crestButton.startsWith('somn') ? '#4338ca' : crestButton.startsWith('antl') ? '#7c2d12' : crestButton.startsWith('kark') ? '#155e75' : crestButton.startsWith('lili') ? '#9d174d' : crestButton.startsWith('vexh') ? '#334155' : crestButton.startsWith('zafi') ? '#be123c' : crestButton.startsWith('elka') ? '#14532d' : crestButton.startsWith('bris') ? '#713f12' : crestButton.startsWith('noct') ? '#1d4ed8' : crestButton.startsWith('loko') ? '#44403c' : crestButton.startsWith('aeri') ? '#0f766e' : crestButton.startsWith('petr') ? '#57534e' : crestButton.startsWith('medu') ? '#065f46' : crestButton.startsWith('khim') ? '#b91c1c' : crestButton.startsWith('alar') ? '#0369a1' : crestButton.startsWith('vekt') ? '#a21caf' : crestButton.startsWith('pris') ? '#64748b' : crestButton.startsWith('nix') ? '#5b21b6' : crestButton.startsWith('bori') ? '#78350f' : crestButton.startsWith('aeli') ? '#065f46' : crestButton.startsWith('malc') ? '#581c87' : crestButton.startsWith('igni') ? '#c2410c' : '#14532d';
        const gStroke = crestButton.startsWith('nyx') ? '#c084fc' : crestButton.startsWith('thorn') ? '#34d399' : crestButton.startsWith('kryo') ? '#67e8f9' : crestButton.startsWith('aure') ? '#fde047' : crestButton.startsWith('vcal') ? '#60a5fa' : crestButton.startsWith('vwng') ? '#d8b4fe' : crestButton.startsWith('cind') ? '#fb923c' : crestButton.startsWith('bslt') ? '#fbbf24' : crestButton.startsWith('slrn') ? '#fde047' : crestButton.startsWith('rftw') ? '#7dd3fc' : crestButton.startsWith('glac') ? '#67e8f9' : crestButton.startsWith('morg') ? '#c084fc' : crestButton.startsWith('kenj') ? '#7dd3fc' : crestButton.startsWith('thal') ? '#5eead4' : crestButton.startsWith('vesp') ? '#fda4af' : crestButton.startsWith('kair') ? '#fcd34d' : crestButton.startsWith('ursa') ? '#86efac' : crestButton.startsWith('rave') ? '#a5f3fc' : crestButton.startsWith('lumi') ? '#fde68a' : crestButton.startsWith('vant') ? '#fdba74' : crestButton.startsWith('chel') ? '#7dd3fc' : crestButton.startsWith('kits') ? '#c4b5fd' : crestButton.startsWith('arac') ? '#d8b4fe' : crestButton.startsWith('cele') ? '#fde68a' : crestButton.startsWith('halv') ? '#bae6fd' : crestButton.startsWith('sekh') ? '#fcd34d' : crestButton.startsWith('myce') ? '#f0abfc' : crestButton.startsWith('neph') ? '#a5b4fc' : crestButton.startsWith('goro') ? '#fca5a5' : crestButton.startsWith('neri') ? '#7dd3fc' : crestButton.startsWith('vals') ? '#fbcfe8' : crestButton.startsWith('uros') ? '#bef264' : crestButton.startsWith('somn') ? '#c7d2fe' : crestButton.startsWith('antl') ? '#fdba74' : crestButton.startsWith('kark') ? '#a5f3fc' : crestButton.startsWith('lili') ? '#f9a8d4' : crestButton.startsWith('vexh') ? '#cbd5e1' : crestButton.startsWith('zafi') ? '#fecdd3' : crestButton.startsWith('elka') ? '#bbf7d0' : crestButton.startsWith('bris') ? '#fde68a' : crestButton.startsWith('noct') ? '#dbeafe' : crestButton.startsWith('loko') ? '#d6d3d1' : crestButton.startsWith('aeri') ? '#99f6e4' : crestButton.startsWith('petr') ? '#e7e5e4' : crestButton.startsWith('medu') ? '#6ee7b7' : crestButton.startsWith('khim') ? '#fecaca' : crestButton.startsWith('alar') ? '#bae6fd' : crestButton.startsWith('vekt') ? '#f5d0fe' : crestButton.startsWith('pris') ? '#ffffff' : crestButton.startsWith('nix') ? '#c4b5fd' : crestButton.startsWith('bori') ? '#fcd34d' : crestButton.startsWith('aeli') ? '#a7f3d0' : crestButton.startsWith('malc') ? '#d8b4fe' : crestButton.startsWith('igni') ? '#ffedd5' : '#4ade80';
        const gCore = crestButton.startsWith('nyx') ? '#22c55e' : crestButton.startsWith('thorn') ? '#10b981' : crestButton.startsWith('kryo') ? '#22d3ee' : crestButton.startsWith('aure') ? '#facc15' : crestButton.startsWith('vcal') ? '#3b82f6' : crestButton.startsWith('vwng') ? '#c084fc' : crestButton.startsWith('cind') ? '#f97316' : crestButton.startsWith('bslt') ? '#f59e0b' : crestButton.startsWith('slrn') ? '#facc15' : crestButton.startsWith('rftw') ? '#38bdf8' : crestButton.startsWith('glac') ? '#22d3ee' : crestButton.startsWith('morg') ? '#4ade80' : crestButton.startsWith('kenj') ? '#38bdf8' : crestButton.startsWith('thal') ? '#2dd4bf' : crestButton.startsWith('vesp') ? '#e11d48' : crestButton.startsWith('kair') ? '#f59e0b' : crestButton.startsWith('ursa') ? '#22c55e' : crestButton.startsWith('rave') ? '#06b6d4' : crestButton.startsWith('lumi') ? '#eab308' : crestButton.startsWith('vant') ? '#f97316' : crestButton.startsWith('chel') ? '#0284c7' : crestButton.startsWith('kits') ? '#8b5cf6' : crestButton.startsWith('arac') ? '#a855f7' : crestButton.startsWith('cele') ? '#fbbf24' : crestButton.startsWith('halv') ? '#ea580c' : crestButton.startsWith('sekh') ? '#d97706' : crestButton.startsWith('myce') ? '#d946ef' : crestButton.startsWith('neph') ? '#6366f1' : crestButton.startsWith('goro') ? '#dc2626' : crestButton.startsWith('neri') ? '#0ea5e9' : crestButton.startsWith('vals') ? '#f472b6' : crestButton.startsWith('uros') ? '#65a30d' : crestButton.startsWith('somn') ? '#818cf8' : crestButton.startsWith('antl') ? '#c2410c' : crestButton.startsWith('kark') ? '#22d3ee' : crestButton.startsWith('lili') ? '#db2777' : crestButton.startsWith('vexh') ? '#64748b' : crestButton.startsWith('zafi') ? '#fb7185' : crestButton.startsWith('elka') ? '#16a34a' : crestButton.startsWith('bris') ? '#a16207' : crestButton.startsWith('noct') ? '#93c5fd' : crestButton.startsWith('loko') ? '#78716c' : crestButton.startsWith('aeri') ? '#2dd4bf' : crestButton.startsWith('petr') ? '#a8a29e' : crestButton.startsWith('medu') ? '#10b981' : crestButton.startsWith('khim') ? '#ef4444' : crestButton.startsWith('alar') ? '#38bdf8' : crestButton.startsWith('vekt') ? '#e879f9' : crestButton.startsWith('pris') ? '#e2e8f0' : crestButton.startsWith('nix') ? '#7c3aed' : crestButton.startsWith('bori') ? '#b45309' : crestButton.startsWith('aeli') ? '#059669' : crestButton.startsWith('malc') ? '#9333ea' : crestButton.startsWith('igni') ? '#fb923c' : '#22c55e';
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,4 36,15 31,34 13,34 8,15" fill={gFill} stroke={gStroke} strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="22" cy="20" r="6" fill={gCore} stroke="#ffffff" strokeWidth="1.2" />
          </svg>
        );
      }
      case 'nyx-l2-hex':
      case 'thorn-l2-hex':
      case 'kryo-l2-hex':
      case 'aure-l2-hex':
      case 'vcal-l2-hex':
      case 'vwng-l2-hex':
      case 'cind-l2-hex':
      case 'bslt-l2-hex':
      case 'slrn-l2-hex':
      case 'plag-l2-hex':
      case 'rftw-l2-hex':
      case 'glac-l2-hex':
      case 'morg-l2-hex':
      case 'kenj-l2-hex':
      case 'thal-l2-hex':
      case 'vesp-l2-hex':
      case 'kair-l2-hex':
      case 'ursa-l2-hex':
      case 'rave-l2-hex':
      case 'lumi-l2-hex':
      case 'vant-l2-hex':
      case 'chel-l2-hex':
      case 'kits-l2-hex':
      case 'arac-l2-hex':
      case 'cele-l2-hex':
      case 'halv-l2-hex':
      case 'sekh-l2-hex':
      case 'myce-l2-hex':
      case 'neph-l2-hex':
      case 'goro-l2-hex':
      case 'neri-l2-hex':
      case 'vals-l2-hex':
      case 'uros-l2-hex':
      case 'somn-l2-hex':
      case 'antl-l2-hex':
      case 'kark-l2-hex':
      case 'lili-l2-hex':
      case 'vexh-l2-hex':
      case 'zafi-l2-hex':
      case 'elka-l2-hex':
      case 'bris-l2-hex':
      case 'noct-l2-hex':
      case 'loko-l2-hex':
      case 'aeri-l2-hex':
      case 'petr-l2-hex':
      case 'medu-l2-hex':
      case 'khim-l2-hex':
      case 'alar-l2-hex':
      case 'vekt-l2-hex':
      case 'pris-l2-hex':
      case 'nix-l2-hex':
      case 'bori-l2-hex':
      case 'aeli-l2-hex':
      case 'malc-l2-hex':
      case 'igni-l2-hex': {
        const hFill = crestButton.startsWith('nyx') ? '#2e1065' : crestButton.startsWith('thorn') ? '#022c22' : crestButton.startsWith('kryo') ? '#083344' : crestButton.startsWith('aure') ? '#422006' : crestButton.startsWith('vcal') ? '#0f172a' : crestButton.startsWith('vwng') ? '#1e0b3b' : crestButton.startsWith('cind') ? '#3b0f06' : crestButton.startsWith('bslt') ? '#291204' : crestButton.startsWith('slrn') ? '#2e1904' : crestButton.startsWith('rftw') ? '#091529' : crestButton.startsWith('glac') ? '#082f49' : crestButton.startsWith('morg') ? '#1e0b3b' : crestButton.startsWith('kenj') ? '#0c2a4d' : crestButton.startsWith('thal') ? '#042f2e' : crestButton.startsWith('vesp') ? '#450a0a' : crestButton.startsWith('kair') ? '#451a03' : crestButton.startsWith('ursa') ? '#052e16' : crestButton.startsWith('rave') ? '#083344' : crestButton.startsWith('lumi') ? '#422006' : crestButton.startsWith('vant') ? '#431407' : crestButton.startsWith('chel') ? '#082f49' : crestButton.startsWith('kits') ? '#2e1065' : crestButton.startsWith('arac') ? '#2e1065' : crestButton.startsWith('cele') ? '#451a03' : crestButton.startsWith('halv') ? '#431407' : crestButton.startsWith('sekh') ? '#451a03' : crestButton.startsWith('myce') ? '#4a044e' : crestButton.startsWith('neph') ? '#1e1b4b' : crestButton.startsWith('goro') ? '#450a0a' : crestButton.startsWith('neri') ? '#082f49' : crestButton.startsWith('vals') ? '#500724' : crestButton.startsWith('uros') ? '#1a2e05' : crestButton.startsWith('somn') ? '#1e1b4b' : crestButton.startsWith('antl') ? '#431407' : crestButton.startsWith('kark') ? '#083344' : crestButton.startsWith('lili') ? '#500724' : crestButton.startsWith('vexh') ? '#0f172a' : crestButton.startsWith('zafi') ? '#4c0519' : crestButton.startsWith('elka') ? '#052e16' : crestButton.startsWith('bris') ? '#422006' : crestButton.startsWith('noct') ? '#172554' : crestButton.startsWith('loko') ? '#1c1917' : crestButton.startsWith('aeri') ? '#042f2e' : crestButton.startsWith('petr') ? '#292524' : crestButton.startsWith('medu') ? '#022c22' : crestButton.startsWith('khim') ? '#2a0505' : crestButton.startsWith('alar') ? '#082f49' : crestButton.startsWith('vekt') ? '#2e1065' : crestButton.startsWith('pris') ? '#0f172a' : crestButton.startsWith('nix') ? '#2e1065' : crestButton.startsWith('bori') ? '#451a03' : crestButton.startsWith('aeli') ? '#022c22' : crestButton.startsWith('malc') ? '#2e1065' : crestButton.startsWith('igni') ? '#431407' : '#05210e';
        const hStroke = crestButton.startsWith('nyx') ? '#d8b4fe' : crestButton.startsWith('thorn') ? '#6ee7b7' : crestButton.startsWith('kryo') ? '#67e8f9' : crestButton.startsWith('aure') ? '#fde047' : crestButton.startsWith('vcal') ? '#93c5fd' : crestButton.startsWith('vwng') ? '#e9d5ff' : crestButton.startsWith('cind') ? '#fdba74' : crestButton.startsWith('bslt') ? '#fcd34d' : crestButton.startsWith('slrn') ? '#fef08a' : crestButton.startsWith('rftw') ? '#7dd3fc' : crestButton.startsWith('glac') ? '#a5f3fc' : crestButton.startsWith('morg') ? '#d8b4fe' : crestButton.startsWith('kenj') ? '#7dd3fc' : crestButton.startsWith('thal') ? '#5eead4' : crestButton.startsWith('vesp') ? '#fda4af' : crestButton.startsWith('kair') ? '#fcd34d' : crestButton.startsWith('ursa') ? '#86efac' : crestButton.startsWith('rave') ? '#a5f3fc' : crestButton.startsWith('lumi') ? '#fde68a' : crestButton.startsWith('vant') ? '#fdba74' : crestButton.startsWith('chel') ? '#7dd3fc' : crestButton.startsWith('kits') ? '#c4b5fd' : crestButton.startsWith('arac') ? '#d8b4fe' : crestButton.startsWith('cele') ? '#fde68a' : crestButton.startsWith('halv') ? '#bae6fd' : crestButton.startsWith('sekh') ? '#fcd34d' : crestButton.startsWith('myce') ? '#f0abfc' : crestButton.startsWith('neph') ? '#a5b4fc' : crestButton.startsWith('goro') ? '#fca5a5' : crestButton.startsWith('neri') ? '#7dd3fc' : crestButton.startsWith('vals') ? '#fbcfe8' : crestButton.startsWith('uros') ? '#bef264' : crestButton.startsWith('somn') ? '#c7d2fe' : crestButton.startsWith('antl') ? '#fdba74' : crestButton.startsWith('kark') ? '#a5f3fc' : crestButton.startsWith('lili') ? '#f9a8d4' : crestButton.startsWith('vexh') ? '#cbd5e1' : crestButton.startsWith('zafi') ? '#fecdd3' : crestButton.startsWith('elka') ? '#bbf7d0' : crestButton.startsWith('bris') ? '#fde68a' : crestButton.startsWith('noct') ? '#dbeafe' : crestButton.startsWith('loko') ? '#d6d3d1' : crestButton.startsWith('aeri') ? '#99f6e4' : crestButton.startsWith('petr') ? '#e7e5e4' : crestButton.startsWith('medu') ? '#6ee7b7' : crestButton.startsWith('khim') ? '#fecaca' : crestButton.startsWith('alar') ? '#bae6fd' : crestButton.startsWith('vekt') ? '#f5d0fe' : crestButton.startsWith('pris') ? '#ffffff' : crestButton.startsWith('nix') ? '#c4b5fd' : crestButton.startsWith('bori') ? '#fcd34d' : crestButton.startsWith('aeli') ? '#a7f3d0' : crestButton.startsWith('malc') ? '#d8b4fe' : crestButton.startsWith('igni') ? '#ffedd5' : '#86efac';
        const hCore = crestButton.startsWith('nyx') ? '#9333ea' : crestButton.startsWith('thorn') ? '#059669' : crestButton.startsWith('kryo') ? '#0891b2' : crestButton.startsWith('aure') ? '#ca8a04' : crestButton.startsWith('vcal') ? '#2563eb' : crestButton.startsWith('vwng') ? '#7e22ce' : crestButton.startsWith('cind') ? '#ea580c' : crestButton.startsWith('bslt') ? '#d97706' : crestButton.startsWith('slrn') ? '#eab308' : crestButton.startsWith('rftw') ? '#0284c7' : crestButton.startsWith('glac') ? '#0891b2' : crestButton.startsWith('morg') ? '#22c55e' : crestButton.startsWith('kenj') ? '#0284c7' : crestButton.startsWith('thal') ? '#2dd4bf' : crestButton.startsWith('vesp') ? '#e11d48' : crestButton.startsWith('kair') ? '#f59e0b' : crestButton.startsWith('ursa') ? '#22c55e' : crestButton.startsWith('rave') ? '#06b6d4' : crestButton.startsWith('lumi') ? '#eab308' : crestButton.startsWith('vant') ? '#f97316' : crestButton.startsWith('chel') ? '#0284c7' : crestButton.startsWith('kits') ? '#8b5cf6' : crestButton.startsWith('arac') ? '#a855f7' : crestButton.startsWith('cele') ? '#fbbf24' : crestButton.startsWith('halv') ? '#ea580c' : crestButton.startsWith('sekh') ? '#d97706' : crestButton.startsWith('myce') ? '#d946ef' : crestButton.startsWith('neph') ? '#6366f1' : crestButton.startsWith('goro') ? '#dc2626' : crestButton.startsWith('neri') ? '#0ea5e9' : crestButton.startsWith('vals') ? '#f472b6' : crestButton.startsWith('uros') ? '#65a30d' : crestButton.startsWith('somn') ? '#818cf8' : crestButton.startsWith('antl') ? '#c2410c' : crestButton.startsWith('kark') ? '#22d3ee' : crestButton.startsWith('lili') ? '#db2777' : crestButton.startsWith('vexh') ? '#64748b' : crestButton.startsWith('zafi') ? '#fb7185' : crestButton.startsWith('elka') ? '#16a34a' : crestButton.startsWith('bris') ? '#a16207' : crestButton.startsWith('noct') ? '#93c5fd' : crestButton.startsWith('loko') ? '#78716c' : crestButton.startsWith('aeri') ? '#2dd4bf' : crestButton.startsWith('petr') ? '#a8a29e' : crestButton.startsWith('medu') ? '#10b981' : crestButton.startsWith('khim') ? '#ef4444' : crestButton.startsWith('alar') ? '#38bdf8' : crestButton.startsWith('vekt') ? '#e879f9' : crestButton.startsWith('pris') ? '#e2e8f0' : crestButton.startsWith('nix') ? '#7c3aed' : crestButton.startsWith('bori') ? '#b45309' : crestButton.startsWith('aeli') ? '#059669' : crestButton.startsWith('malc') ? '#9333ea' : crestButton.startsWith('igni') ? '#fb923c' : '#16a34a';
        return (
          <svg viewBox="0 0 44 40" className="w-full h-full">
            <polygon points="22,3 37,11 37,29 22,37 7,29 7,11" fill={hFill} stroke={hStroke} strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="22,10 30,20 22,30 14,20" fill={hCore} />
          </svg>
        );
      }
      case 'nyx-l3-daggers':
      case 'thorn-l3-antlers':
      case 'kryo-l3-halberd':
      case 'aure-l3-lion':
      case 'vcal-l3-coils':
      case 'vwng-l3-crescents':
      case 'cind-l3-fangs':
      case 'bslt-l3-monolith':
      case 'slrn-l3-lance':
      case 'plag-l3-vials':
      case 'rftw-l3-hourglass':
      case 'glac-l3-fangs':
      case 'morg-l3-skulls':
      case 'kenj-l3-blades':
      case 'thal-l3-coils':
      case 'vesp-l3-fangs':
      case 'kair-l3-fists':
      case 'ursa-l3-claws':
      case 'rave-l3-cutlasses':
      case 'lumi-l3-lanterns':
      case 'vant-l3-bolts':
      case 'chel-l3-shell':
      case 'kits-l3-tails':
      case 'arac-l3-fangs':
      case 'cele-l3-horn':
      case 'halv-l3-axes':
      case 'sekh-l3-disk':
      case 'myce-l3-cap':
      case 'neph-l3-fin':
      case 'goro-l3-club':
      case 'neri-l3-trident':
      case 'vals-l3-gears':
      case 'uros-l3-coils':
      case 'somn-l3-net':
      case 'antl-l3-antlers':
      case 'kark-l3-claws':
      case 'lili-l3-hex':
      case 'vexh-l3-helm':
      case 'zafi-l3-smoke':
      case 'elka-l3-antlers':
      case 'bris-l3-tusks':
      case 'noct-l3-moon':
      case 'loko-l3-boiler':
      case 'aeri-l3-talons':
      case 'petr-l3-gaze':
      case 'medu-l3-serpents':
      case 'khim-l3-triad':
      case 'alar-l3-mane':
      case 'vekt-l3-blades':
      case 'pris-l3-prism':
      case 'nix-l3-fangs':
      case 'bori-l3-anvil':
      case 'aeli-l3-thorns':
      case 'malc-l3-hex':
      case 'igni-l3-magma': {
        const tFill = crestButton.startsWith('nyx') ? '#7e22ce' : crestButton.startsWith('thorn') ? '#059669' : crestButton.startsWith('kryo') ? '#0891b2' : crestButton.startsWith('aure') ? '#ca8a04' : crestButton.startsWith('vcal') ? '#2563eb' : crestButton.startsWith('vwng') ? '#6b21a8' : crestButton.startsWith('cind') ? '#dc2626' : crestButton.startsWith('bslt') ? '#b45309' : crestButton.startsWith('slrn') ? '#ca8a04' : crestButton.startsWith('rftw') ? '#0284c7' : crestButton.startsWith('glac') ? '#0891b2' : crestButton.startsWith('morg') ? '#7e22ce' : crestButton.startsWith('kenj') ? '#0369a1' : crestButton.startsWith('thal') ? '#115e59' : crestButton.startsWith('vesp') ? '#881337' : crestButton.startsWith('kair') ? '#92400e' : crestButton.startsWith('ursa') ? '#14532d' : crestButton.startsWith('rave') ? '#155e75' : crestButton.startsWith('lumi') ? '#854d0e' : crestButton.startsWith('vant') ? '#9a3412' : crestButton.startsWith('chel') ? '#075985' : crestButton.startsWith('kits') ? '#5b21b6' : crestButton.startsWith('arac') ? '#581c87' : crestButton.startsWith('cele') ? '#b45309' : crestButton.startsWith('halv') ? '#9a3412' : crestButton.startsWith('sekh') ? '#92400e' : crestButton.startsWith('myce') ? '#86198f' : crestButton.startsWith('neph') ? '#3730a3' : crestButton.startsWith('goro') ? '#991b1b' : crestButton.startsWith('neri') ? '#075985' : crestButton.startsWith('vals') ? '#be185d' : crestButton.startsWith('uros') ? '#3f6212' : crestButton.startsWith('somn') ? '#4338ca' : crestButton.startsWith('antl') ? '#7c2d12' : crestButton.startsWith('kark') ? '#155e75' : crestButton.startsWith('lili') ? '#9d174d' : crestButton.startsWith('vexh') ? '#334155' : crestButton.startsWith('zafi') ? '#be123c' : crestButton.startsWith('elka') ? '#14532d' : crestButton.startsWith('bris') ? '#713f12' : crestButton.startsWith('noct') ? '#1d4ed8' : crestButton.startsWith('loko') ? '#44403c' : crestButton.startsWith('aeri') ? '#0f766e' : crestButton.startsWith('petr') ? '#57534e' : crestButton.startsWith('medu') ? '#065f46' : crestButton.startsWith('khim') ? '#b91c1c' : crestButton.startsWith('alar') ? '#0369a1' : crestButton.startsWith('vekt') ? '#a21caf' : crestButton.startsWith('pris') ? '#64748b' : crestButton.startsWith('nix') ? '#5b21b6' : crestButton.startsWith('bori') ? '#78350f' : crestButton.startsWith('aeli') ? '#065f46' : crestButton.startsWith('malc') ? '#581c87' : crestButton.startsWith('igni') ? '#c2410c' : '#15803d';
        const tCore = crestButton.startsWith('nyx') ? '#2e1065' : crestButton.startsWith('thorn') ? '#022c22' : crestButton.startsWith('kryo') ? '#083344' : crestButton.startsWith('aure') ? '#422006' : crestButton.startsWith('vcal') ? '#0f172a' : crestButton.startsWith('vwng') ? '#1e0b3b' : crestButton.startsWith('cind') ? '#450a0a' : crestButton.startsWith('bslt') ? '#451a03' : crestButton.startsWith('slrn') ? '#422006' : crestButton.startsWith('rftw') ? '#0f172a' : crestButton.startsWith('glac') ? '#083344' : crestButton.startsWith('morg') ? '#02170a' : crestButton.startsWith('kenj') ? '#082f49' : crestButton.startsWith('thal') ? '#042f2e' : crestButton.startsWith('vesp') ? '#450a0a' : crestButton.startsWith('kair') ? '#451a03' : crestButton.startsWith('ursa') ? '#052e16' : crestButton.startsWith('rave') ? '#083344' : crestButton.startsWith('lumi') ? '#422006' : crestButton.startsWith('vant') ? '#431407' : crestButton.startsWith('chel') ? '#082f49' : crestButton.startsWith('kits') ? '#2e1065' : crestButton.startsWith('arac') ? '#2e1065' : crestButton.startsWith('cele') ? '#451a03' : crestButton.startsWith('halv') ? '#431407' : crestButton.startsWith('sekh') ? '#451a03' : crestButton.startsWith('myce') ? '#4a044e' : crestButton.startsWith('neph') ? '#1e1b4b' : crestButton.startsWith('goro') ? '#450a0a' : crestButton.startsWith('neri') ? '#082f49' : crestButton.startsWith('vals') ? '#500724' : crestButton.startsWith('uros') ? '#1a2e05' : crestButton.startsWith('somn') ? '#1e1b4b' : crestButton.startsWith('antl') ? '#431407' : crestButton.startsWith('kark') ? '#083344' : crestButton.startsWith('lili') ? '#500724' : crestButton.startsWith('vexh') ? '#0f172a' : crestButton.startsWith('zafi') ? '#4c0519' : crestButton.startsWith('elka') ? '#052e16' : crestButton.startsWith('bris') ? '#422006' : crestButton.startsWith('noct') ? '#172554' : crestButton.startsWith('loko') ? '#1c1917' : crestButton.startsWith('aeri') ? '#042f2e' : crestButton.startsWith('petr') ? '#292524' : crestButton.startsWith('medu') ? '#022c22' : crestButton.startsWith('khim') ? '#2a0505' : crestButton.startsWith('alar') ? '#082f49' : crestButton.startsWith('vekt') ? '#2e1065' : crestButton.startsWith('pris') ? '#0f172a' : crestButton.startsWith('nix') ? '#2e1065' : crestButton.startsWith('bori') ? '#451a03' : crestButton.startsWith('aeli') ? '#022c22' : crestButton.startsWith('malc') ? '#2e1065' : crestButton.startsWith('igni') ? '#431407' : '#052e16';
        const tStroke = crestButton.startsWith('nyx') ? '#e9d5ff' : crestButton.startsWith('thorn') ? '#a7f3d0' : crestButton.startsWith('kryo') ? '#a5f3fc' : crestButton.startsWith('aure') ? '#fef08a' : crestButton.startsWith('vcal') ? '#bfdbfe' : crestButton.startsWith('vwng') ? '#f3e8ff' : crestButton.startsWith('cind') ? '#fed7aa' : crestButton.startsWith('bslt') ? '#fde68a' : crestButton.startsWith('slrn') ? '#fef9c3' : crestButton.startsWith('rftw') ? '#bae6fd' : crestButton.startsWith('glac') ? '#cffafe' : crestButton.startsWith('morg') ? '#e9d5ff' : crestButton.startsWith('kenj') ? '#bae6fd' : crestButton.startsWith('thal') ? '#5eead4' : crestButton.startsWith('vesp') ? '#fda4af' : crestButton.startsWith('kair') ? '#fcd34d' : crestButton.startsWith('ursa') ? '#86efac' : crestButton.startsWith('rave') ? '#a5f3fc' : crestButton.startsWith('lumi') ? '#fde68a' : crestButton.startsWith('vant') ? '#fdba74' : crestButton.startsWith('chel') ? '#7dd3fc' : crestButton.startsWith('kits') ? '#c4b5fd' : crestButton.startsWith('arac') ? '#d8b4fe' : crestButton.startsWith('cele') ? '#fde68a' : crestButton.startsWith('halv') ? '#bae6fd' : crestButton.startsWith('sekh') ? '#fcd34d' : crestButton.startsWith('myce') ? '#f0abfc' : crestButton.startsWith('neph') ? '#a5b4fc' : crestButton.startsWith('goro') ? '#fca5a5' : crestButton.startsWith('neri') ? '#7dd3fc' : crestButton.startsWith('vals') ? '#fbcfe8' : crestButton.startsWith('uros') ? '#bef264' : crestButton.startsWith('somn') ? '#c7d2fe' : crestButton.startsWith('antl') ? '#fdba74' : crestButton.startsWith('kark') ? '#a5f3fc' : crestButton.startsWith('lili') ? '#f9a8d4' : crestButton.startsWith('vexh') ? '#cbd5e1' : crestButton.startsWith('zafi') ? '#fecdd3' : crestButton.startsWith('elka') ? '#bbf7d0' : crestButton.startsWith('bris') ? '#fde68a' : crestButton.startsWith('noct') ? '#dbeafe' : crestButton.startsWith('loko') ? '#d6d3d1' : crestButton.startsWith('aeri') ? '#99f6e4' : crestButton.startsWith('petr') ? '#e7e5e4' : crestButton.startsWith('medu') ? '#6ee7b7' : crestButton.startsWith('khim') ? '#fecaca' : crestButton.startsWith('alar') ? '#bae6fd' : crestButton.startsWith('vekt') ? '#f5d0fe' : crestButton.startsWith('pris') ? '#ffffff' : crestButton.startsWith('nix') ? '#c4b5fd' : crestButton.startsWith('bori') ? '#fcd34d' : crestButton.startsWith('aeli') ? '#a7f3d0' : crestButton.startsWith('malc') ? '#d8b4fe' : crestButton.startsWith('igni') ? '#ffedd5' : '#bbf7d0';
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M10 30L22 7l7 5-13 21z" fill={tFill} stroke={tStroke} strokeWidth="1.4" />
            <path d="M54 30L42 7l-7 5 13 21z" fill={tFill} stroke={tStroke} strokeWidth="1.4" />
            <polygon points="32,7 41,20 32,34 23,20" fill={tCore} stroke={tStroke} strokeWidth="1.7" />
            <circle cx="32" cy="20" r="3.6" fill="#ffffff" />
          </svg>
        );
      }
      case 'nyx-l4-wings':
      case 'thorn-l4-wings':
      case 'kryo-l4-wings':
      case 'aure-l4-wings':
      case 'vcal-l4-wings':
      case 'vwng-l4-wings':
      case 'cind-l4-wings':
      case 'bslt-l4-wings':
      case 'slrn-l4-wings':
      case 'plag-l4-wings':
      case 'rftw-l4-wings':
      case 'glac-l4-wings':
      case 'morg-l4-wings':
      case 'kenj-l4-wings':
      case 'thal-l4-wings':
      case 'vesp-l4-wings':
      case 'kair-l4-wings':
      case 'ursa-l4-wings':
      case 'rave-l4-wings':
      case 'lumi-l4-wings':
      case 'vant-l4-wings':
      case 'chel-l4-wings':
      case 'kits-l4-wings':
      case 'arac-l4-wings':
      case 'cele-l4-wings':
      case 'halv-l4-wings':
      case 'sekh-l4-wings':
      case 'myce-l4-wings':
      case 'neph-l4-wings':
      case 'goro-l4-wings':
      case 'neri-l4-wings':
      case 'vals-l4-wings':
      case 'uros-l4-wings':
      case 'somn-l4-wings':
      case 'antl-l4-wings':
      case 'kark-l4-wings':
      case 'lili-l4-wings':
      case 'vexh-l4-wings':
      case 'zafi-l4-wings':
      case 'elka-l4-wings':
      case 'bris-l4-wings':
      case 'noct-l4-wings':
      case 'loko-l4-wings':
      case 'aeri-l4-wings':
      case 'petr-l4-wings':
      case 'medu-l4-wings':
      case 'khim-l4-wings':
      case 'alar-l4-wings':
      case 'vekt-l4-wings':
      case 'pris-l4-wings':
      case 'nix-l4-wings':
      case 'bori-l4-wings':
      case 'aeli-l4-wings':
      case 'malc-l4-wings':
      case 'igni-l4-wings': {
        const wFill = crestButton.startsWith('nyx') ? '#6b21a8' : crestButton.startsWith('thorn') ? '#047857' : crestButton.startsWith('kryo') ? '#0e7490' : crestButton.startsWith('aure') ? '#a16207' : crestButton.startsWith('vcal') ? '#1d4ed8' : crestButton.startsWith('vwng') ? '#7e22ce' : crestButton.startsWith('cind') ? '#c2410c' : crestButton.startsWith('bslt') ? '#b45309' : crestButton.startsWith('slrn') ? '#ca8a04' : crestButton.startsWith('rftw') ? '#1d4ed8' : crestButton.startsWith('glac') ? '#0e7490' : crestButton.startsWith('morg') ? '#6b21a8' : crestButton.startsWith('kenj') ? '#075985' : crestButton.startsWith('thal') ? '#115e59' : crestButton.startsWith('vesp') ? '#881337' : crestButton.startsWith('kair') ? '#92400e' : crestButton.startsWith('ursa') ? '#14532d' : crestButton.startsWith('rave') ? '#155e75' : crestButton.startsWith('lumi') ? '#854d0e' : crestButton.startsWith('vant') ? '#9a3412' : crestButton.startsWith('chel') ? '#075985' : crestButton.startsWith('kits') ? '#5b21b6' : crestButton.startsWith('arac') ? '#581c87' : crestButton.startsWith('cele') ? '#b45309' : crestButton.startsWith('halv') ? '#9a3412' : crestButton.startsWith('sekh') ? '#92400e' : crestButton.startsWith('myce') ? '#86198f' : crestButton.startsWith('neph') ? '#3730a3' : crestButton.startsWith('goro') ? '#991b1b' : crestButton.startsWith('neri') ? '#075985' : crestButton.startsWith('vals') ? '#be185d' : crestButton.startsWith('uros') ? '#3f6212' : crestButton.startsWith('somn') ? '#4338ca' : crestButton.startsWith('antl') ? '#7c2d12' : crestButton.startsWith('kark') ? '#155e75' : crestButton.startsWith('lili') ? '#9d174d' : crestButton.startsWith('vexh') ? '#334155' : crestButton.startsWith('zafi') ? '#be123c' : crestButton.startsWith('elka') ? '#14532d' : crestButton.startsWith('bris') ? '#713f12' : crestButton.startsWith('noct') ? '#1d4ed8' : crestButton.startsWith('loko') ? '#44403c' : crestButton.startsWith('aeri') ? '#0f766e' : crestButton.startsWith('petr') ? '#57534e' : crestButton.startsWith('medu') ? '#065f46' : crestButton.startsWith('khim') ? '#b91c1c' : crestButton.startsWith('alar') ? '#0369a1' : crestButton.startsWith('vekt') ? '#a21caf' : crestButton.startsWith('pris') ? '#64748b' : crestButton.startsWith('nix') ? '#5b21b6' : crestButton.startsWith('bori') ? '#78350f' : crestButton.startsWith('aeli') ? '#065f46' : crestButton.startsWith('malc') ? '#581c87' : crestButton.startsWith('igni') ? '#c2410c' : '#15803d';
        const wCore = crestButton.startsWith('nyx') ? '#2e1065' : crestButton.startsWith('thorn') ? '#022c22' : crestButton.startsWith('kryo') ? '#083344' : crestButton.startsWith('aure') ? '#422006' : crestButton.startsWith('vcal') ? '#0f172a' : crestButton.startsWith('vwng') ? '#1e0b3b' : crestButton.startsWith('cind') ? '#450a0a' : crestButton.startsWith('bslt') ? '#451a03' : crestButton.startsWith('slrn') ? '#422006' : crestButton.startsWith('rftw') ? '#0f172a' : crestButton.startsWith('glac') ? '#082f49' : crestButton.startsWith('morg') ? '#02170a' : crestButton.startsWith('kenj') ? '#082f49' : crestButton.startsWith('thal') ? '#042f2e' : crestButton.startsWith('vesp') ? '#450a0a' : crestButton.startsWith('kair') ? '#451a03' : crestButton.startsWith('ursa') ? '#052e16' : crestButton.startsWith('rave') ? '#083344' : crestButton.startsWith('lumi') ? '#422006' : crestButton.startsWith('vant') ? '#431407' : crestButton.startsWith('chel') ? '#082f49' : crestButton.startsWith('kits') ? '#2e1065' : crestButton.startsWith('arac') ? '#2e1065' : crestButton.startsWith('cele') ? '#451a03' : crestButton.startsWith('halv') ? '#431407' : crestButton.startsWith('sekh') ? '#451a03' : crestButton.startsWith('myce') ? '#4a044e' : crestButton.startsWith('neph') ? '#1e1b4b' : crestButton.startsWith('goro') ? '#450a0a' : crestButton.startsWith('neri') ? '#082f49' : crestButton.startsWith('vals') ? '#500724' : crestButton.startsWith('uros') ? '#1a2e05' : crestButton.startsWith('somn') ? '#1e1b4b' : crestButton.startsWith('antl') ? '#431407' : crestButton.startsWith('kark') ? '#083344' : crestButton.startsWith('lili') ? '#500724' : crestButton.startsWith('vexh') ? '#0f172a' : crestButton.startsWith('zafi') ? '#4c0519' : crestButton.startsWith('elka') ? '#052e16' : crestButton.startsWith('bris') ? '#422006' : crestButton.startsWith('noct') ? '#172554' : crestButton.startsWith('loko') ? '#1c1917' : crestButton.startsWith('aeri') ? '#042f2e' : crestButton.startsWith('petr') ? '#292524' : crestButton.startsWith('medu') ? '#022c22' : crestButton.startsWith('khim') ? '#2a0505' : crestButton.startsWith('alar') ? '#082f49' : crestButton.startsWith('vekt') ? '#2e1065' : crestButton.startsWith('pris') ? '#0f172a' : crestButton.startsWith('nix') ? '#2e1065' : crestButton.startsWith('bori') ? '#451a03' : crestButton.startsWith('aeli') ? '#022c22' : crestButton.startsWith('malc') ? '#2e1065' : crestButton.startsWith('igni') ? '#431407' : '#052e16';
        const wStroke = crestButton.startsWith('nyx') ? '#f3e8ff' : crestButton.startsWith('thorn') ? '#d1fae5' : crestButton.startsWith('kryo') ? '#cffafe' : crestButton.startsWith('aure') ? '#fef9c3' : crestButton.startsWith('vcal') ? '#dbeafe' : crestButton.startsWith('vwng') ? '#f3e8ff' : crestButton.startsWith('cind') ? '#ffedd5' : crestButton.startsWith('bslt') ? '#fef3c7' : crestButton.startsWith('slrn') ? '#fefce8' : crestButton.startsWith('rftw') ? '#e0f2fe' : crestButton.startsWith('glac') ? '#e0f2fe' : crestButton.startsWith('morg') ? '#f3e8ff' : crestButton.startsWith('kenj') ? '#e0f2fe' : crestButton.startsWith('thal') ? '#5eead4' : crestButton.startsWith('vesp') ? '#fda4af' : crestButton.startsWith('kair') ? '#fcd34d' : crestButton.startsWith('ursa') ? '#86efac' : crestButton.startsWith('rave') ? '#a5f3fc' : crestButton.startsWith('lumi') ? '#fde68a' : crestButton.startsWith('vant') ? '#fdba74' : crestButton.startsWith('chel') ? '#7dd3fc' : crestButton.startsWith('kits') ? '#c4b5fd' : crestButton.startsWith('arac') ? '#d8b4fe' : crestButton.startsWith('cele') ? '#fde68a' : crestButton.startsWith('halv') ? '#bae6fd' : crestButton.startsWith('sekh') ? '#fcd34d' : crestButton.startsWith('myce') ? '#f0abfc' : crestButton.startsWith('neph') ? '#a5b4fc' : crestButton.startsWith('goro') ? '#fca5a5' : crestButton.startsWith('neri') ? '#7dd3fc' : crestButton.startsWith('vals') ? '#fbcfe8' : crestButton.startsWith('uros') ? '#bef264' : crestButton.startsWith('somn') ? '#c7d2fe' : crestButton.startsWith('antl') ? '#fdba74' : crestButton.startsWith('kark') ? '#a5f3fc' : crestButton.startsWith('lili') ? '#f9a8d4' : crestButton.startsWith('vexh') ? '#cbd5e1' : crestButton.startsWith('zafi') ? '#fecdd3' : crestButton.startsWith('elka') ? '#bbf7d0' : crestButton.startsWith('bris') ? '#fde68a' : crestButton.startsWith('noct') ? '#dbeafe' : crestButton.startsWith('loko') ? '#d6d3d1' : crestButton.startsWith('aeri') ? '#99f6e4' : crestButton.startsWith('petr') ? '#e7e5e4' : crestButton.startsWith('medu') ? '#6ee7b7' : crestButton.startsWith('khim') ? '#fecaca' : crestButton.startsWith('alar') ? '#bae6fd' : crestButton.startsWith('vekt') ? '#f5d0fe' : crestButton.startsWith('pris') ? '#ffffff' : crestButton.startsWith('nix') ? '#c4b5fd' : crestButton.startsWith('bori') ? '#fcd34d' : crestButton.startsWith('aeli') ? '#a7f3d0' : crestButton.startsWith('malc') ? '#d8b4fe' : crestButton.startsWith('igni') ? '#ffedd5' : '#dcfce7';
        const wGem = crestButton.startsWith('nyx') ? '#22c55e' : crestButton.startsWith('thorn') ? '#34d399' : crestButton.startsWith('kryo') ? '#22d3ee' : crestButton.startsWith('aure') ? '#facc15' : crestButton.startsWith('vcal') ? '#f43f5e' : crestButton.startsWith('vwng') ? '#22d3ee' : crestButton.startsWith('cind') ? '#dc2626' : crestButton.startsWith('bslt') ? '#f59e0b' : crestButton.startsWith('slrn') ? '#38bdf8' : crestButton.startsWith('rftw') ? '#38bdf8' : crestButton.startsWith('glac') ? '#22d3ee' : crestButton.startsWith('morg') ? '#4ade80' : crestButton.startsWith('kenj') ? '#facc15' : crestButton.startsWith('thal') ? '#facc15' : crestButton.startsWith('vesp') ? '#fecdd3' : crestButton.startsWith('kair') ? '#fff7ed' : crestButton.startsWith('ursa') ? '#f59e0b' : crestButton.startsWith('rave') ? '#facc15' : crestButton.startsWith('lumi') ? '#fef9c3' : crestButton.startsWith('vant') ? '#fde68a' : crestButton.startsWith('chel') ? '#4ade80' : crestButton.startsWith('kits') ? '#fde047' : crestButton.startsWith('arac') ? '#84cc16' : crestButton.startsWith('cele') ? '#7dd3fc' : crestButton.startsWith('halv') ? '#38bdf8' : crestButton.startsWith('sekh') ? '#2dd4bf' : crestButton.startsWith('myce') ? '#a3e635' : crestButton.startsWith('neph') ? '#f9a8d4' : crestButton.startsWith('goro') ? '#f59e0b' : crestButton.startsWith('neri') ? '#facc15' : crestButton.startsWith('vals') ? '#fbbf24' : crestButton.startsWith('uros') ? '#f97316' : crestButton.startsWith('somn') ? '#fde68a' : crestButton.startsWith('antl') ? '#5eead4' : crestButton.startsWith('kark') ? '#facc15' : crestButton.startsWith('lili') ? '#fb923c' : crestButton.startsWith('vexh') ? '#a855f7' : crestButton.startsWith('zafi') ? '#2dd4bf' : crestButton.startsWith('elka') ? '#fbbf24' : crestButton.startsWith('bris') ? '#f97316' : crestButton.startsWith('noct') ? '#fde68a' : crestButton.startsWith('loko') ? '#fb923c' : crestButton.startsWith('aeri') ? '#facc15' : crestButton.startsWith('petr') ? '#34d399' : crestButton.startsWith('medu') ? '#a3e635' : crestButton.startsWith('khim') ? '#fbbf24' : crestButton.startsWith('alar') ? '#fde68a' : crestButton.startsWith('vekt') ? '#22d3ee' : crestButton.startsWith('pris') ? '#f472b6' : crestButton.startsWith('nix') ? '#f472b6' : crestButton.startsWith('bori') ? '#38bdf8' : crestButton.startsWith('aeli') ? '#fbbf24' : crestButton.startsWith('malc') ? '#ef4444' : crestButton.startsWith('igni') ? '#fde047' : '#a3e635';
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M25 18L3 6l5 8-3 4 11 4-2 4 12 1z" fill={wFill} stroke={wStroke} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M39 18L61 6l-5 8 3 4-11 4 2 4-12 1z" fill={wFill} stroke={wStroke} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M32 6l10 10-3 15-7 5-7-5-3-15z" fill={wCore} stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
            <polygon points="32,11 36,19 32,29 28,19" fill={wGem} />
          </svg>
        );
      }
      case 'nyx-l5-shield':
      case 'thorn-l5-shield':
      case 'kryo-l5-shield':
      case 'aure-l5-shield':
      case 'vcal-l5-shield':
      case 'vwng-l5-shield':
      case 'cind-l5-shield':
      case 'bslt-l5-shield':
      case 'slrn-l5-shield':
      case 'plag-l5-shield':
      case 'rftw-l5-shield':
      case 'glac-l5-shield':
      case 'morg-l5-shield':
      case 'kenj-l5-shield':
      case 'thal-l5-shield':
      case 'vesp-l5-shield':
      case 'kair-l5-shield':
      case 'ursa-l5-shield':
      case 'rave-l5-shield':
      case 'lumi-l5-shield':
      case 'vant-l5-shield':
      case 'chel-l5-shield':
      case 'kits-l5-shield':
      case 'arac-l5-shield':
      case 'cele-l5-shield':
      case 'halv-l5-shield':
      case 'sekh-l5-shield':
      case 'myce-l5-shield':
      case 'neph-l5-shield':
      case 'goro-l5-shield':
      case 'neri-l5-shield':
      case 'vals-l5-shield':
      case 'uros-l5-shield':
      case 'somn-l5-shield':
      case 'antl-l5-shield':
      case 'kark-l5-shield':
      case 'lili-l5-shield':
      case 'vexh-l5-shield':
      case 'zafi-l5-shield':
      case 'elka-l5-shield':
      case 'bris-l5-shield':
      case 'noct-l5-shield':
      case 'loko-l5-shield':
      case 'aeri-l5-shield':
      case 'petr-l5-shield':
      case 'medu-l5-shield':
      case 'khim-l5-shield':
      case 'alar-l5-shield':
      case 'vekt-l5-shield':
      case 'pris-l5-shield':
      case 'nix-l5-shield':
      case 'bori-l5-shield':
      case 'aeli-l5-shield':
      case 'malc-l5-shield':
      case 'igni-l5-shield': {
        const sFill = crestButton.startsWith('nyx') ? '#581c87' : crestButton.startsWith('thorn') ? '#065f46' : crestButton.startsWith('kryo') ? '#155e75' : crestButton.startsWith('aure') ? '#854d0e' : crestButton.startsWith('vcal') ? '#1e3a8a' : crestButton.startsWith('vwng') ? '#6b21a8' : crestButton.startsWith('cind') ? '#b91c1c' : crestButton.startsWith('bslt') ? '#92400e' : crestButton.startsWith('slrn') ? '#854d0e' : crestButton.startsWith('rftw') ? '#312e81' : crestButton.startsWith('glac') ? '#155e75' : crestButton.startsWith('morg') ? '#14532d' : crestButton.startsWith('kenj') ? '#155e75' : crestButton.startsWith('thal') ? '#115e59' : crestButton.startsWith('vesp') ? '#881337' : crestButton.startsWith('kair') ? '#92400e' : crestButton.startsWith('ursa') ? '#14532d' : crestButton.startsWith('rave') ? '#155e75' : crestButton.startsWith('lumi') ? '#854d0e' : crestButton.startsWith('vant') ? '#9a3412' : crestButton.startsWith('chel') ? '#075985' : crestButton.startsWith('kits') ? '#5b21b6' : crestButton.startsWith('arac') ? '#581c87' : crestButton.startsWith('cele') ? '#b45309' : crestButton.startsWith('halv') ? '#9a3412' : crestButton.startsWith('sekh') ? '#92400e' : crestButton.startsWith('myce') ? '#86198f' : crestButton.startsWith('neph') ? '#3730a3' : crestButton.startsWith('goro') ? '#991b1b' : crestButton.startsWith('neri') ? '#075985' : crestButton.startsWith('vals') ? '#be185d' : crestButton.startsWith('uros') ? '#3f6212' : crestButton.startsWith('somn') ? '#4338ca' : crestButton.startsWith('antl') ? '#7c2d12' : crestButton.startsWith('kark') ? '#155e75' : crestButton.startsWith('lili') ? '#9d174d' : crestButton.startsWith('vexh') ? '#334155' : crestButton.startsWith('zafi') ? '#be123c' : crestButton.startsWith('elka') ? '#14532d' : crestButton.startsWith('bris') ? '#713f12' : crestButton.startsWith('noct') ? '#1d4ed8' : crestButton.startsWith('loko') ? '#44403c' : crestButton.startsWith('aeri') ? '#0f766e' : crestButton.startsWith('petr') ? '#57534e' : crestButton.startsWith('medu') ? '#065f46' : crestButton.startsWith('khim') ? '#b91c1c' : crestButton.startsWith('alar') ? '#0369a1' : crestButton.startsWith('vekt') ? '#a21caf' : crestButton.startsWith('pris') ? '#64748b' : crestButton.startsWith('nix') ? '#5b21b6' : crestButton.startsWith('bori') ? '#78350f' : crestButton.startsWith('aeli') ? '#065f46' : crestButton.startsWith('malc') ? '#581c87' : crestButton.startsWith('igni') ? '#c2410c' : '#166534';
        const sCore = crestButton.startsWith('nyx') ? '#2e1065' : crestButton.startsWith('thorn') ? '#022c22' : crestButton.startsWith('kryo') ? '#083344' : crestButton.startsWith('aure') ? '#422006' : crestButton.startsWith('vcal') ? '#0f172a' : crestButton.startsWith('vwng') ? '#1e0b3b' : crestButton.startsWith('cind') ? '#450a0a' : crestButton.startsWith('bslt') ? '#451a03' : crestButton.startsWith('slrn') ? '#422006' : crestButton.startsWith('rftw') ? '#090d1f' : crestButton.startsWith('glac') ? '#082f49' : crestButton.startsWith('morg') ? '#02170a' : crestButton.startsWith('kenj') ? '#04101f' : crestButton.startsWith('thal') ? '#042f2e' : crestButton.startsWith('vesp') ? '#450a0a' : crestButton.startsWith('kair') ? '#451a03' : crestButton.startsWith('ursa') ? '#052e16' : crestButton.startsWith('rave') ? '#083344' : crestButton.startsWith('lumi') ? '#422006' : crestButton.startsWith('vant') ? '#431407' : crestButton.startsWith('chel') ? '#082f49' : crestButton.startsWith('kits') ? '#2e1065' : crestButton.startsWith('arac') ? '#2e1065' : crestButton.startsWith('cele') ? '#451a03' : crestButton.startsWith('halv') ? '#431407' : crestButton.startsWith('sekh') ? '#451a03' : crestButton.startsWith('myce') ? '#4a044e' : crestButton.startsWith('neph') ? '#1e1b4b' : crestButton.startsWith('goro') ? '#450a0a' : crestButton.startsWith('neri') ? '#082f49' : crestButton.startsWith('vals') ? '#500724' : crestButton.startsWith('uros') ? '#1a2e05' : crestButton.startsWith('somn') ? '#1e1b4b' : crestButton.startsWith('antl') ? '#431407' : crestButton.startsWith('kark') ? '#083344' : crestButton.startsWith('lili') ? '#500724' : crestButton.startsWith('vexh') ? '#0f172a' : crestButton.startsWith('zafi') ? '#4c0519' : crestButton.startsWith('elka') ? '#052e16' : crestButton.startsWith('bris') ? '#422006' : crestButton.startsWith('noct') ? '#172554' : crestButton.startsWith('loko') ? '#1c1917' : crestButton.startsWith('aeri') ? '#042f2e' : crestButton.startsWith('petr') ? '#292524' : crestButton.startsWith('medu') ? '#022c22' : crestButton.startsWith('khim') ? '#2a0505' : crestButton.startsWith('alar') ? '#082f49' : crestButton.startsWith('vekt') ? '#2e1065' : crestButton.startsWith('pris') ? '#0f172a' : crestButton.startsWith('nix') ? '#2e1065' : crestButton.startsWith('bori') ? '#451a03' : crestButton.startsWith('aeli') ? '#022c22' : crestButton.startsWith('malc') ? '#2e1065' : crestButton.startsWith('igni') ? '#431407' : '#052e16';
        const sGem = crestButton.startsWith('nyx') ? '#a855f7' : crestButton.startsWith('thorn') ? '#10b981' : crestButton.startsWith('kryo') ? '#06b6d4' : crestButton.startsWith('aure') ? '#eab308' : crestButton.startsWith('vcal') ? '#3b82f6' : crestButton.startsWith('vwng') ? '#22d3ee' : crestButton.startsWith('cind') ? '#f97316' : crestButton.startsWith('bslt') ? '#f59e0b' : crestButton.startsWith('slrn') ? '#38bdf8' : crestButton.startsWith('rftw') ? '#c084fc' : crestButton.startsWith('glac') ? '#fbbf24' : crestButton.startsWith('morg') ? '#22c55e' : crestButton.startsWith('kenj') ? '#38bdf8' : crestButton.startsWith('thal') ? '#facc15' : crestButton.startsWith('vesp') ? '#fecdd3' : crestButton.startsWith('kair') ? '#fff7ed' : crestButton.startsWith('ursa') ? '#f59e0b' : crestButton.startsWith('rave') ? '#facc15' : crestButton.startsWith('lumi') ? '#fef9c3' : crestButton.startsWith('vant') ? '#fde68a' : crestButton.startsWith('chel') ? '#4ade80' : crestButton.startsWith('kits') ? '#fde047' : crestButton.startsWith('arac') ? '#84cc16' : crestButton.startsWith('cele') ? '#7dd3fc' : crestButton.startsWith('halv') ? '#38bdf8' : crestButton.startsWith('sekh') ? '#2dd4bf' : crestButton.startsWith('myce') ? '#a3e635' : crestButton.startsWith('neph') ? '#f9a8d4' : crestButton.startsWith('goro') ? '#f59e0b' : crestButton.startsWith('neri') ? '#facc15' : crestButton.startsWith('vals') ? '#fbbf24' : crestButton.startsWith('uros') ? '#f97316' : crestButton.startsWith('somn') ? '#fde68a' : crestButton.startsWith('antl') ? '#5eead4' : crestButton.startsWith('kark') ? '#facc15' : crestButton.startsWith('lili') ? '#fb923c' : crestButton.startsWith('vexh') ? '#a855f7' : crestButton.startsWith('zafi') ? '#2dd4bf' : crestButton.startsWith('elka') ? '#fbbf24' : crestButton.startsWith('bris') ? '#f97316' : crestButton.startsWith('noct') ? '#fde68a' : crestButton.startsWith('loko') ? '#fb923c' : crestButton.startsWith('aeri') ? '#facc15' : crestButton.startsWith('petr') ? '#34d399' : crestButton.startsWith('medu') ? '#a3e635' : crestButton.startsWith('khim') ? '#fbbf24' : crestButton.startsWith('alar') ? '#fde68a' : crestButton.startsWith('vekt') ? '#22d3ee' : crestButton.startsWith('pris') ? '#f472b6' : crestButton.startsWith('nix') ? '#f472b6' : crestButton.startsWith('bori') ? '#38bdf8' : crestButton.startsWith('aeli') ? '#fbbf24' : crestButton.startsWith('malc') ? '#ef4444' : crestButton.startsWith('igni') ? '#fde047' : '#4ade80';
        return (
          <svg viewBox="0 0 64 40" className="w-full h-full">
            <path d="M22 14L4 7l4 8-4 4 10 3-2 5 13 3.5z" fill={sFill} stroke="#ffffff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M42 14l18-7-4 8 4 4-10 3 2 5-13 3.5z" fill={sFill} stroke="#ffffff" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M20 7l12-3 12 3v14c0 7.5-5.2 12.6-12 15.5C25.2 33.6 20 28.5 20 21V7z" fill={sCore} stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,12 37,20 32,28 27,20" fill={sGem} stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      }
      case 'nyx-l6-crown':
      case 'thorn-l6-crown':
      case 'kryo-l6-crown':
      case 'aure-l6-crown':
      case 'vcal-l6-crown':
      case 'vwng-l6-crown':
      case 'cind-l6-crown':
      case 'bslt-l6-crown':
      case 'slrn-l6-crown':
      case 'plag-l6-crown':
      case 'rftw-l6-crown':
      case 'glac-l6-crown':
      case 'morg-l6-crown':
      case 'kenj-l6-crown':
      case 'thal-l6-crown':
      case 'vesp-l6-crown':
      case 'kair-l6-crown':
      case 'ursa-l6-crown':
      case 'rave-l6-crown':
      case 'lumi-l6-crown':
      case 'vant-l6-crown':
      case 'chel-l6-crown':
      case 'kits-l6-crown':
      case 'arac-l6-crown':
      case 'cele-l6-crown':
      case 'halv-l6-crown':
      case 'sekh-l6-crown':
      case 'myce-l6-crown':
      case 'neph-l6-crown':
      case 'goro-l6-crown':
      case 'neri-l6-crown':
      case 'vals-l6-crown':
      case 'uros-l6-crown':
      case 'somn-l6-crown':
      case 'antl-l6-crown':
      case 'kark-l6-crown':
      case 'lili-l6-crown':
      case 'vexh-l6-crown':
      case 'zafi-l6-crown':
      case 'elka-l6-crown':
      case 'bris-l6-crown':
      case 'noct-l6-crown':
      case 'loko-l6-crown':
      case 'aeri-l6-crown':
      case 'petr-l6-crown':
      case 'medu-l6-crown':
      case 'khim-l6-crown':
      case 'alar-l6-crown':
      case 'vekt-l6-crown':
      case 'pris-l6-crown':
      case 'nix-l6-crown':
      case 'bori-l6-crown':
      case 'aeli-l6-crown':
      case 'malc-l6-crown':
      case 'igni-l6-crown': {
        const cBg = crestButton.startsWith('nyx') ? '#2e1065' : crestButton.startsWith('thorn') ? '#022c22' : crestButton.startsWith('kryo') ? '#083344' : crestButton.startsWith('aure') ? '#422006' : crestButton.startsWith('vcal') ? '#0f172a' : crestButton.startsWith('vwng') ? '#1e0b3b' : crestButton.startsWith('cind') ? '#450a0a' : crestButton.startsWith('bslt') ? '#451a03' : crestButton.startsWith('slrn') ? '#422006' : crestButton.startsWith('rftw') ? '#1e1b4b' : crestButton.startsWith('glac') ? '#082f49' : crestButton.startsWith('morg') ? '#170529' : crestButton.startsWith('kenj') ? '#04101f' : crestButton.startsWith('thal') ? '#042f2e' : crestButton.startsWith('vesp') ? '#450a0a' : crestButton.startsWith('kair') ? '#451a03' : crestButton.startsWith('ursa') ? '#052e16' : crestButton.startsWith('rave') ? '#083344' : crestButton.startsWith('lumi') ? '#422006' : crestButton.startsWith('vant') ? '#431407' : crestButton.startsWith('chel') ? '#082f49' : crestButton.startsWith('kits') ? '#2e1065' : crestButton.startsWith('arac') ? '#2e1065' : crestButton.startsWith('cele') ? '#451a03' : crestButton.startsWith('halv') ? '#431407' : crestButton.startsWith('sekh') ? '#451a03' : crestButton.startsWith('myce') ? '#4a044e' : crestButton.startsWith('neph') ? '#1e1b4b' : crestButton.startsWith('goro') ? '#450a0a' : crestButton.startsWith('neri') ? '#082f49' : crestButton.startsWith('vals') ? '#500724' : crestButton.startsWith('uros') ? '#1a2e05' : crestButton.startsWith('somn') ? '#1e1b4b' : crestButton.startsWith('antl') ? '#431407' : crestButton.startsWith('kark') ? '#083344' : crestButton.startsWith('lili') ? '#500724' : crestButton.startsWith('vexh') ? '#0f172a' : crestButton.startsWith('zafi') ? '#4c0519' : crestButton.startsWith('elka') ? '#052e16' : crestButton.startsWith('bris') ? '#422006' : crestButton.startsWith('noct') ? '#172554' : crestButton.startsWith('loko') ? '#1c1917' : crestButton.startsWith('aeri') ? '#042f2e' : crestButton.startsWith('petr') ? '#292524' : crestButton.startsWith('medu') ? '#022c22' : crestButton.startsWith('khim') ? '#2a0505' : crestButton.startsWith('alar') ? '#082f49' : crestButton.startsWith('vekt') ? '#2e1065' : crestButton.startsWith('pris') ? '#0f172a' : crestButton.startsWith('nix') ? '#2e1065' : crestButton.startsWith('bori') ? '#451a03' : crestButton.startsWith('aeli') ? '#022c22' : crestButton.startsWith('malc') ? '#2e1065' : crestButton.startsWith('igni') ? '#431407' : '#052e16';
        const cMid = crestButton.startsWith('nyx') ? '#9333ea' : crestButton.startsWith('thorn') ? '#059669' : crestButton.startsWith('kryo') ? '#0891b2' : crestButton.startsWith('aure') ? '#ca8a04' : crestButton.startsWith('vcal') ? '#2563eb' : crestButton.startsWith('vwng') ? '#7e22ce' : crestButton.startsWith('cind') ? '#dc2626' : crestButton.startsWith('bslt') ? '#d97706' : crestButton.startsWith('slrn') ? '#eab308' : crestButton.startsWith('rftw') ? '#0284c7' : crestButton.startsWith('glac') ? '#0891b2' : crestButton.startsWith('morg') ? '#16a34a' : crestButton.startsWith('kenj') ? '#0284c7' : crestButton.startsWith('thal') ? '#2dd4bf' : crestButton.startsWith('vesp') ? '#e11d48' : crestButton.startsWith('kair') ? '#f59e0b' : crestButton.startsWith('ursa') ? '#22c55e' : crestButton.startsWith('rave') ? '#06b6d4' : crestButton.startsWith('lumi') ? '#eab308' : crestButton.startsWith('vant') ? '#f97316' : crestButton.startsWith('chel') ? '#0284c7' : crestButton.startsWith('kits') ? '#8b5cf6' : crestButton.startsWith('arac') ? '#a855f7' : crestButton.startsWith('cele') ? '#fbbf24' : crestButton.startsWith('halv') ? '#ea580c' : crestButton.startsWith('sekh') ? '#d97706' : crestButton.startsWith('myce') ? '#d946ef' : crestButton.startsWith('neph') ? '#6366f1' : crestButton.startsWith('goro') ? '#dc2626' : crestButton.startsWith('neri') ? '#0ea5e9' : crestButton.startsWith('vals') ? '#f472b6' : crestButton.startsWith('uros') ? '#65a30d' : crestButton.startsWith('somn') ? '#818cf8' : crestButton.startsWith('antl') ? '#c2410c' : crestButton.startsWith('kark') ? '#22d3ee' : crestButton.startsWith('lili') ? '#db2777' : crestButton.startsWith('vexh') ? '#64748b' : crestButton.startsWith('zafi') ? '#fb7185' : crestButton.startsWith('elka') ? '#16a34a' : crestButton.startsWith('bris') ? '#a16207' : crestButton.startsWith('noct') ? '#93c5fd' : crestButton.startsWith('loko') ? '#78716c' : crestButton.startsWith('aeri') ? '#2dd4bf' : crestButton.startsWith('petr') ? '#a8a29e' : crestButton.startsWith('medu') ? '#10b981' : crestButton.startsWith('khim') ? '#ef4444' : crestButton.startsWith('alar') ? '#38bdf8' : crestButton.startsWith('vekt') ? '#e879f9' : crestButton.startsWith('pris') ? '#e2e8f0' : crestButton.startsWith('nix') ? '#7c3aed' : crestButton.startsWith('bori') ? '#b45309' : crestButton.startsWith('aeli') ? '#059669' : crestButton.startsWith('malc') ? '#9333ea' : crestButton.startsWith('igni') ? '#fb923c' : '#16a34a';
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12" fill={cBg} stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,10 38,22 32,34 26,22" fill={cMid} stroke="#ffffff" strokeWidth="1.2" />
            <polygon points="32,15 35,22 32,29 29,22" fill="#ffffff" />
          </svg>
        );
      }
      case 'vr-l6-maelstrom-crown':
      default:
        return (
          <svg viewBox="0 0 64 44" className="w-full h-full">
            <polygon
              points="32,2 37,12 49,5 45,17 61,15 47,25 53,35 38,32 32,42 26,32 11,35 17,25 3,15 19,17 15,5 27,12"
              fill="#192842"
              stroke="#f0f9ff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon points="32,7 37,17 47,16 40,25 32,36 24,25 17,16 27,17" fill="#274069" stroke="#7dd3fc" strokeWidth="1.1" />
            <polygon points="32,12 37,22 32,32 27,22" fill="#38bdf8" stroke="#fde68a" strokeWidth="1.2" />
            <polygon points="32,15 34.5,22 32,29 29.5,22" fill="#ffffff" />
          </svg>
        );
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        filter: `drop-shadow(0 2px 5px rgba(0,0,0,0.9)) drop-shadow(0 0 4px ${rarityTheme.border}66)`,
      }}
    >
      {renderSvg()}
    </span>
  );
};

export const PowerBadgeVisual: React.FC<{
  powerStyle?: PowerStyleId;
  value: number | string;
  showLabel?: boolean;
  sizePx?: number;
  valueSizePx?: number;
  useCssVars?: boolean;
  compact?: boolean;
}> = ({
  powerStyle = 'default',
  value,
  showLabel = false,
  sizePx,
  valueSizePx,
  useCssVars = false,
  compact = false,
}) => {
  const powerSpec = getPowerStyleSpec(powerStyle);
  const shape = powerSpec.shapeVariant ?? 'circle';

  const formattedValue = typeof value === 'number' ? formatStatDisplay(value) : value;
  const valueLen = String(formattedValue).length;
  const lenScale = valueLen >= 5 ? 0.68 : valueLen === 4 ? 0.8 : 1;

  const baseSize = sizePx ?? (compact ? 48 : 56);
  const baseFont = Math.max(7, Math.round((valueSizePx ?? (compact ? 17 : 20)) * lenScale));
  const boxStyle: React.CSSProperties = useCssVars
    ? {
        width: `calc(${baseSize}px * var(--power-badge-scale, 1))`,
        height: `calc(${baseSize}px * var(--power-badge-scale, 1))`,
      }
    : {
        width: `${baseSize}px`,
        height: `${baseSize}px`,
      };
  const textStyle: React.CSSProperties = useCssVars
    ? { fontSize: `calc(${baseFont}px * var(--power-badge-scale, 1))` }
    : { fontSize: `${baseFont}px` };

  const labelEl = showLabel ? (
    <span
      className="relative text-[7px] font-bold tracking-wider leading-none mb-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
      style={{ color: powerSpec.labelColor }}
    >
      POWER:
    </span>
  ) : null;

  const numEl = (
    <span
      className="relative font-display font-extrabold text-white tabular-nums leading-none tracking-tight drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
      style={textStyle}
    >
      {formattedValue}
    </span>
  );

  if (shape === 'octagon') {
    const octClip =
      'polygon(29% 0%, 71% 0%, 100% 29%, 100% 71%, 71% 100%, 29% 100%, 0% 71%, 0% 29%)';
    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.9))' }}
      >
        <div
          className="absolute inset-0 p-[2.5px]"
          style={{ clipPath: octClip, background: powerSpec.borderColor }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ clipPath: octClip, background: powerSpec.gradient }}
          >
            {labelEl}
            {numEl}
          </div>
        </div>
      </div>
    );
  }

  const isFrostBadge = powerStyle?.startsWith('frost-');

  if (shape === 'cogwheel') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.92))' }}
      >
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full">
          <path
            d="M27 3h10l2 7.2a22 22 0 0 1 5.4 2.2l6.2-3.9 7.1 7.1-3.9 6.2a22 22 0 0 1 2.2 5.4L61 27v10l-7.2 2a22 22 0 0 1-2.2 5.4l3.9 6.2-7.1 7.1-6.2-3.9a22 22 0 0 1-5.4 2.2L37 61H27l-2-7.2a22 22 0 0 1-5.4-2.2l-6.2 3.9-7.1-7.1 3.9-6.2a22 22 0 0 1-2.2-5.4L3 37V27l7.2-2a22 22 0 0 1 2.2-5.4l-3.9-6.2 7.1-7.1 6.2 3.9a22 22 0 0 1 5.4-2.2Z"
            fill={isFrostBadge ? '#27405c' : '#474a52'}
            stroke={isFrostBadge ? '#bae6fd' : '#cbd5e1'}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle
            cx="32"
            cy="32"
            r="20.5"
            fill={isFrostBadge ? '#0f1c2e' : '#18191e'}
            stroke={isFrostBadge ? '#38bdf8' : '#94a3b8'}
            strokeWidth="1.8"
          />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  if (shape === 'winged') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.92))' }}
      >
        <svg viewBox="0 0 76 64" className="absolute -inset-x-[12%] inset-y-0 w-[124%] h-full overflow-visible">
          {/* Sweeping left & right steel crest wings */}
          <path
            d="M22 28 C12 24, 3 16, 1 6 C11 10, 19 14, 26 20 Z"
            fill={isFrostBadge ? '#27405c' : '#57534e'}
            stroke={isFrostBadge ? '#e0f2fe' : '#e7e5e4'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M54 28 C64 24, 73 16, 75 6 C65 10, 57 14, 50 20 Z"
            fill={isFrostBadge ? '#27405c' : '#57534e'}
            stroke={isFrostBadge ? '#e0f2fe' : '#e7e5e4'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx="38"
            cy="34"
            r="22"
            fill={isFrostBadge ? '#122136' : '#24252a'}
            stroke={isFrostBadge ? '#bae6fd' : '#d6d3d1'}
            strokeWidth="2.2"
          />
          <circle
            cx="38"
            cy="34"
            r="18.5"
            fill="none"
            stroke={isFrostBadge ? '#38bdf8' : '#78716c'}
            strokeWidth="1.1"
          />
        </svg>
        <div className="relative flex flex-col items-center justify-center pt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  if (shape === 'shield') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 9px rgba(0,0,0,0.92))' }}
      >
        <svg viewBox="0 0 60 64" className="absolute inset-0 w-full h-full">
          <path
            d="M8 7h44v23c0 15.5-9.5 25-22 30C17.5 55 8 45.5 8 30V7z"
            fill={isFrostBadge ? '#1d324a' : '#272930'}
            stroke={isFrostBadge ? '#e0f2fe' : '#e2e8f0'}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 11.5h35v18c0 12.2-7.3 19.8-17.5 24-10.2-4.2-17.5-11.8-17.5-24v-18z"
            fill={isFrostBadge ? '#0d1828' : '#14151a'}
            stroke={isFrostBadge ? '#38bdf8' : '#78716c'}
            strokeWidth="1.2"
          />
        </svg>
        <div className="relative flex flex-col items-center justify-center -mt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  if (shape === 'diamond') {
    const diamondClip = 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.92))' }}
      >
        <div
          className="absolute inset-0 p-[2.5px]"
          style={{ clipPath: diamondClip, background: powerSpec.borderColor }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ clipPath: diamondClip, background: powerSpec.gradient }}
          >
            {labelEl}
            {numEl}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'hex-crest') {
    const hexClip = 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)';
    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.92))' }}
      >
        <div
          className="absolute inset-0 p-[2.5px]"
          style={{ clipPath: hexClip, background: powerSpec.borderColor }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ clipPath: hexClip, background: powerSpec.gradient }}
          >
            {labelEl}
            {numEl}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'frost-crown') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 10px rgba(56,189,248,0.45))' }}
      >
        <svg viewBox="0 0 68 68" className="absolute -inset-[8%] w-[116%] h-[116%]">
          <polygon
            points="34,1 40,16 56,8 49,25 67,34 49,43 56,60 40,52 34,67 28,52 12,60 19,43 1,34 19,25 12,8 28,16"
            fill="#1f3a56"
            stroke="#e0f2fe"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="34" r="19" fill="#0d1b2d" stroke="#38bdf8" strokeWidth="2" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  if (shape === 'starburst') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.94))' }}
      >
        <svg viewBox="0 0 68 68" className="absolute -inset-[6%] w-[112%] h-[112%]">
          <polygon
            points="34,2 40,18 56,10 49,26 66,34 49,42 56,58 40,50 34,66 28,50 12,58 19,42 2,34 19,26 12,10 28,18"
            fill="#786352"
            stroke="#e7ded4"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="34" r="19" fill="#18171a" stroke="#d6c3b3" strokeWidth="1.8" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  if (shape === 'volt-capacitor') {
    return (
      <div
        className="relative overflow-hidden rounded-full flex flex-col items-center justify-center border-2 shrink-0"
        style={{
          ...boxStyle,
          borderColor: powerSpec.borderColor,
          background: powerSpec.gradient,
          boxShadow: '0 0 14px rgba(56,189,248,0.45), inset 0 0 0 2px rgba(251,191,36,0.42)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-sky-200/45"
        />
        {labelEl}
        {numEl}
      </div>
    );
  }

  if (shape === 'volt-hex') {
    const hexClip = 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)';
    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 9px rgba(56,189,248,0.45))' }}
      >
        <div
          className="absolute inset-0 p-[2.5px]"
          style={{ clipPath: hexClip, background: 'linear-gradient(155deg, #bae6fd 0%, #fbbf24 100%)' }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ clipPath: hexClip, background: powerSpec.gradient }}
          >
            {labelEl}
            {numEl}
          </div>
        </div>
      </div>
    );
  }

  if (shape === 'volt-gear') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 9px rgba(56,189,248,0.48))' }}
      >
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full">
          <path
            d="M27 3h10l2 7.2a22 22 0 0 1 5.4 2.2l6.2-3.9 7.1 7.1-3.9 6.2a22 22 0 0 1 2.2 5.4L61 27v10l-7.2 2a22 22 0 0 1-2.2 5.4l3.9 6.2-7.1 7.1-6.2-3.9a22 22 0 0 1-5.4 2.2L37 61H27l-2-7.2a22 22 0 0 1-5.4-2.2l-6.2 3.9-7.1-7.1 3.9-6.2a22 22 0 0 1-2.2-5.4L3 37V27l7.2-2a22 22 0 0 1 2.2-5.4l-3.9-6.2 7.1-7.1 6.2 3.9a22 22 0 0 1 5.4-2.2Z"
            fill="#203252"
            stroke="#7dd3fc"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="20.5" fill="#0d1729" stroke="#fbbf24" strokeWidth="1.6" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  if (shape === 'volt-winged') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 10px rgba(56,189,248,0.52))' }}
      >
        <svg viewBox="0 0 76 64" className="absolute -inset-x-[12%] inset-y-0 w-[124%] h-full overflow-visible">
          <path
            d="M22 28 C12 24, 3 16, 1 6 C11 10, 19 14, 26 20 Z"
            fill="#213557"
            stroke="#bae6fd"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M54 28 C64 24, 73 16, 75 6 C65 10, 57 14, 50 20 Z"
            fill="#213557"
            stroke="#bae6fd"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="34" r="22" fill="#101b30" stroke="#7dd3fc" strokeWidth="2.2" />
          <circle cx="38" cy="34" r="18.5" fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        </svg>
        <div className="relative flex flex-col items-center justify-center pt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  if (shape === 'volt-aegis') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 10px rgba(56,189,248,0.52))' }}
      >
        <svg viewBox="0 0 60 64" className="absolute inset-0 w-full h-full">
          <path
            d="M8 7h44v23c0 15.5-9.5 25-22 30C17.5 55 8 45.5 8 30V7z"
            fill="#1c2d4a"
            stroke="#bae6fd"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 11.5h35v18c0 12.2-7.3 19.8-17.5 24-10.2-4.2-17.5-11.8-17.5-24v-18z"
            fill="#0b1322"
            stroke="#fbbf24"
            strokeWidth="1.2"
          />
        </svg>
        <div className="relative flex flex-col items-center justify-center -mt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  if (shape === 'volt-maelstrom') {
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: 'drop-shadow(0 3px 12px rgba(56,189,248,0.62))' }}
      >
        <svg viewBox="0 0 68 68" className="absolute -inset-[8%] w-[116%] h-[116%]">
          <polygon
            points="34,1 40,16 56,8 49,25 67,34 49,43 56,60 40,52 34,67 28,52 12,60 19,43 1,34 19,25 12,8 28,16"
            fill="#1d3257"
            stroke="#f0f9ff"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="34" r="19" fill="#0b1426" stroke="#fbbf24" strokeWidth="2" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  // Circle orb power styles (Lv 1 variants)
  if (
    shape === 'terra-boulder' ||
    shape === 'blight-vial' ||
    shape === 'dawn-sunorb' ||
    shape === 'dusk-eclipse' ||
    shape === 'crimson-ruby' ||
    shape === 'tide-pearl' ||
    shape === 'zephyr-feather' ||
    shape === 'howl-skull' ||
    shape === 'vow-gear' ||
    shape === 'pyre-disc' ||
    shape === 'drak-gem' ||
    shape === 'val-gem' ||
    shape === 'umb-gem' ||
    shape === 'sylph-gem' ||
    shape === 'vorg-gem' ||
    shape === 'astr-gem' ||
    shape === 'mala-gem' ||
    shape === 'nyx-gem' ||
    shape === 'thorn-gem' ||
    shape === 'kryo-gem' ||
    shape === 'aure-gem' ||
    shape === 'vcal-gem' ||
    shape === 'vwng-gem' ||
    shape === 'cind-gem' ||
    shape === 'bslt-gem' ||
    shape === 'slrn-gem' ||
    shape === 'plag-gem' ||
    shape === 'rftw-gem' ||
    shape === 'glac-gem' ||
    shape === 'morg-gem' ||
    shape === 'kenj-gem' ||
    shape === 'thal-gem' ||
    shape === 'vesp-gem' ||
    shape === 'kair-gem' ||
    shape === 'ursa-gem' ||
    shape === 'rave-gem' ||
    shape === 'lumi-gem' ||
    shape === 'vant-gem' ||
    shape === 'chel-gem' ||
    shape === 'kits-gem' ||
    shape === 'arac-gem' ||
    shape === 'cele-gem' ||
    shape === 'halv-gem' ||
    shape === 'sekh-gem' ||
    shape === 'myce-gem' ||
    shape === 'neph-gem' ||
    shape === 'goro-gem' ||
    shape === 'neri-gem' ||
    shape === 'vals-gem' ||
    shape === 'uros-gem' ||
    shape === 'somn-gem' ||
    shape === 'antl-gem' ||
    shape === 'kark-gem' ||
    shape === 'lili-gem' ||
    shape === 'vexh-gem' ||
    shape === 'zafi-gem' ||
    shape === 'elka-gem' ||
    shape === 'bris-gem' ||
    shape === 'noct-gem' ||
    shape === 'loko-gem' ||
    shape === 'aeri-gem' ||
    shape === 'petr-gem' ||
    shape === 'medu-gem' ||
    shape === 'khim-gem' ||
    shape === 'alar-gem' ||
    shape === 'vekt-gem' ||
    shape === 'pris-gem' ||
    shape === 'nix-gem' ||
    shape === 'bori-gem' ||
    shape === 'aeli-gem' ||
    shape === 'malc-gem' ||
    shape === 'igni-gem'
  ) {
    return (
      <div
        className="relative overflow-hidden rounded-full flex flex-col items-center justify-center border-2 shrink-0"
        style={{
          ...boxStyle,
          borderColor: powerSpec.borderColor,
          background: powerSpec.gradient,
          boxShadow: powerSpec.shadow,
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-white/30"
        />
        {labelEl}
        {numEl}
      </div>
    );
  }

  // Hexagonal power styles (Lv 2 variants)
  if (
    shape === 'terra-hex' ||
    shape === 'blight-hex' ||
    shape === 'dawn-hex' ||
    shape === 'dusk-hex' ||
    shape === 'crimson-hex' ||
    shape === 'tide-wave' ||
    shape === 'zephyr-arrow' ||
    shape === 'howl-claw' ||
    shape === 'vow-iron' ||
    shape === 'pyre-fire' ||
    shape === 'drak-hex' ||
    shape === 'val-hex' ||
    shape === 'umb-hex' ||
    shape === 'sylph-hex' ||
    shape === 'vorg-hex' ||
    shape === 'astr-hex' ||
    shape === 'mala-hex' ||
    shape === 'nyx-hex' ||
    shape === 'thorn-hex' ||
    shape === 'kryo-hex' ||
    shape === 'aure-hex' ||
    shape === 'vcal-hex' ||
    shape === 'vwng-hex' ||
    shape === 'cind-hex' ||
    shape === 'bslt-hex' ||
    shape === 'slrn-hex' ||
    shape === 'plag-hex' ||
    shape === 'rftw-hex' ||
    shape === 'glac-hex' ||
    shape === 'morg-hex' ||
    shape === 'kenj-hex' ||
    shape === 'thal-hex' ||
    shape === 'vesp-hex' ||
    shape === 'kair-hex' ||
    shape === 'ursa-hex' ||
    shape === 'rave-hex' ||
    shape === 'lumi-hex' ||
    shape === 'vant-hex' ||
    shape === 'chel-hex' ||
    shape === 'kits-hex' ||
    shape === 'arac-hex' ||
    shape === 'cele-hex' ||
    shape === 'halv-hex' ||
    shape === 'sekh-hex' ||
    shape === 'myce-hex' ||
    shape === 'neph-hex' ||
    shape === 'goro-hex' ||
    shape === 'neri-hex' ||
    shape === 'vals-hex' ||
    shape === 'uros-hex' ||
    shape === 'somn-hex' ||
    shape === 'antl-hex' ||
    shape === 'kark-hex' ||
    shape === 'lili-hex' ||
    shape === 'vexh-hex' ||
    shape === 'zafi-hex' ||
    shape === 'elka-hex' ||
    shape === 'bris-hex' ||
    shape === 'noct-hex' ||
    shape === 'loko-hex' ||
    shape === 'aeri-hex' ||
    shape === 'petr-hex' ||
    shape === 'medu-hex' ||
    shape === 'khim-hex' ||
    shape === 'alar-hex' ||
    shape === 'vekt-hex' ||
    shape === 'pris-hex' ||
    shape === 'nix-hex' ||
    shape === 'bori-hex' ||
    shape === 'aeli-hex' ||
    shape === 'malc-hex' ||
    shape === 'igni-hex'
  ) {
    const hexClip = 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)';
    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: `drop-shadow(0 3px 9px ${powerSpec.borderColor}66)` }}
      >
        <div
          className="absolute inset-0 p-[2.5px]"
          style={{ clipPath: hexClip, background: powerSpec.borderColor }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ clipPath: hexClip, background: powerSpec.gradient }}
          >
            {labelEl}
            {numEl}
          </div>
        </div>
      </div>
    );
  }

  // Gear / Cogwheel power styles (Lv 3 variants)
  if (
    shape === 'terra-gear' ||
    shape === 'blight-gear' ||
    shape === 'dawn-gear' ||
    shape === 'dusk-gear' ||
    shape === 'crimson-gear' ||
    shape === 'tide-gear' ||
    shape === 'zephyr-gear' ||
    shape === 'howl-gear' ||
    shape === 'vow-cog' ||
    shape === 'pyre-cog' ||
    shape === 'drak-gear' ||
    shape === 'val-gear' ||
    shape === 'umb-gear' ||
    shape === 'sylph-gear' ||
    shape === 'vorg-gear' ||
    shape === 'astr-gear' ||
    shape === 'mala-gear' ||
    shape === 'nyx-gear' ||
    shape === 'thorn-gear' ||
    shape === 'kryo-gear' ||
    shape === 'aure-gear' ||
    shape === 'vcal-gear' ||
    shape === 'vwng-gear' ||
    shape === 'cind-gear' ||
    shape === 'bslt-gear' ||
    shape === 'slrn-gear' ||
    shape === 'plag-gear' ||
    shape === 'rftw-gear' ||
    shape === 'glac-gear' ||
    shape === 'morg-gear' ||
    shape === 'kenj-gear' ||
    shape === 'thal-gear' ||
    shape === 'vesp-gear' ||
    shape === 'kair-gear' ||
    shape === 'ursa-gear' ||
    shape === 'rave-gear' ||
    shape === 'lumi-gear' ||
    shape === 'vant-gear' ||
    shape === 'chel-gear' ||
    shape === 'kits-gear' ||
    shape === 'arac-gear' ||
    shape === 'cele-gear' ||
    shape === 'halv-gear' ||
    shape === 'sekh-gear' ||
    shape === 'myce-gear' ||
    shape === 'neph-gear' ||
    shape === 'goro-gear' ||
    shape === 'neri-gear' ||
    shape === 'vals-gear' ||
    shape === 'uros-gear' ||
    shape === 'somn-gear' ||
    shape === 'antl-gear' ||
    shape === 'kark-gear' ||
    shape === 'lili-gear' ||
    shape === 'vexh-gear' ||
    shape === 'zafi-gear' ||
    shape === 'elka-gear' ||
    shape === 'bris-gear' ||
    shape === 'noct-gear' ||
    shape === 'loko-gear' ||
    shape === 'aeri-gear' ||
    shape === 'petr-gear' ||
    shape === 'medu-gear' ||
    shape === 'khim-gear' ||
    shape === 'alar-gear' ||
    shape === 'vekt-gear' ||
    shape === 'pris-gear' ||
    shape === 'nix-gear' ||
    shape === 'bori-gear' ||
    shape === 'aeli-gear' ||
    shape === 'malc-gear' ||
    shape === 'igni-gear'
  ) {
    const gearTheme =
      shape === 'rftw-gear'
        ? { outer: '#0f172a', stroke: '#7dd3fc', inner: '#060c1a', ring: '#38bdf8' }
        : shape === 'glac-gear'
        ? { outer: '#083344', stroke: '#a5f3fc', inner: '#041a24', ring: '#22d3ee' }
        : shape === 'morg-gear'
        ? { outer: '#2e1065', stroke: '#c084fc', inner: '#150826', ring: '#4ade80' }
        : shape === 'kenj-gear'
        ? { outer: '#082f49', stroke: '#bae6fd', inner: '#04101f', ring: '#38bdf8' }
        : shape === 'thal-gear'
        ? { outer: '#134e4a', stroke: '#5eead4', inner: '#04211f', ring: '#14b8a6' }
        : shape === 'vesp-gear'
        ? { outer: '#881337', stroke: '#fda4af', inner: '#2a060d', ring: '#e11d48' }
        : shape === 'kair-gear'
        ? { outer: '#92400e', stroke: '#fcd34d', inner: '#2b1503', ring: '#f59e0b' }
        : shape === 'ursa-gear'
        ? { outer: '#14532d', stroke: '#86efac', inner: '#052e16', ring: '#16a34a' }
        : shape === 'rave-gear'
        ? { outer: '#164e63', stroke: '#a5f3fc', inner: '#04202b', ring: '#06b6d4' }
        : shape === 'lumi-gear'
        ? { outer: '#854d0e', stroke: '#fde68a', inner: '#2e1904', ring: '#eab308' }
        : shape === 'vant-gear'
        ? { outer: '#9a3412', stroke: '#fdba74', inner: '#2c0d04', ring: '#f97316' }
        : shape === 'chel-gear'
        ? { outer: '#0c4a6e', stroke: '#7dd3fc', inner: '#041e2e', ring: '#0284c7' }
        : shape === 'kits-gear'
        ? { outer: '#5b21b6', stroke: '#c4b5fd', inner: '#1e1033', ring: '#8b5cf6' }
        : shape === 'arac-gear'
        ? { outer: '#581c87', stroke: '#d8b4fe', inner: '#17052b', ring: '#a855f7' }
        : shape === 'cele-gear'
        ? { outer: '#b45309', stroke: '#fde68a', inner: '#2b1503', ring: '#fbbf24' }
        : shape === 'halv-gear'
        ? { outer: '#7c2d12', stroke: '#bae6fd', inner: '#220a03', ring: '#ea580c' }
        : shape === 'sekh-gear'
        ? { outer: '#92400e', stroke: '#fcd34d', inner: '#2e1904', ring: '#d97706' }
        : shape === 'myce-gear'
        ? { outer: '#86198f', stroke: '#f0abfc', inner: '#2a0a2e', ring: '#d946ef' }
        : shape === 'neph-gear'
        ? { outer: '#3730a3', stroke: '#a5b4fc', inner: '#0d0b2e', ring: '#6366f1' }
        : shape === 'goro-gear'
        ? { outer: '#991b1b', stroke: '#fca5a5', inner: '#2a0505', ring: '#dc2626' }
        : shape === 'neri-gear'
        ? { outer: '#075985', stroke: '#7dd3fc', inner: '#041e33', ring: '#0ea5e9' }
        : shape === 'vals-gear'
        ? { outer: '#be185d', stroke: '#fbcfe8', inner: '#33061c', ring: '#f472b6' }
        : shape === 'uros-gear'
        ? { outer: '#3f6212', stroke: '#bef264', inner: '#1a2e05', ring: '#65a30d' }
        : shape === 'somn-gear'
        ? { outer: '#4338ca', stroke: '#c7d2fe', inner: '#141036', ring: '#818cf8' }
        : shape === 'antl-gear'
        ? { outer: '#7c2d12', stroke: '#fdba74', inner: '#220a03', ring: '#c2410c' }
        : shape === 'kark-gear'
        ? { outer: '#155e75', stroke: '#a5f3fc', inner: '#04252e', ring: '#22d3ee' }
        : shape === 'lili-gear'
        ? { outer: '#9d174d', stroke: '#f9a8d4', inner: '#2e0714', ring: '#db2777' }
        : shape === 'vexh-gear'
        ? { outer: '#334155', stroke: '#cbd5e1', inner: '#0f172a', ring: '#64748b' }
        : shape === 'zafi-gear'
        ? { outer: '#be123c', stroke: '#fecdd3', inner: '#2a060f', ring: '#fb7185' }
        : shape === 'elka-gear'
        ? { outer: '#14532d', stroke: '#bbf7d0', inner: '#052e16', ring: '#16a34a' }
        : shape === 'bris-gear'
        ? { outer: '#713f12', stroke: '#fde68a', inner: '#241203', ring: '#a16207' }
        : shape === 'noct-gear'
        ? { outer: '#1d4ed8', stroke: '#dbeafe', inner: '#0b1e3a', ring: '#93c5fd' }
        : shape === 'loko-gear'
        ? { outer: '#44403c', stroke: '#d6d3d1', inner: '#1c1917', ring: '#78716c' }
        : shape === 'aeri-gear'
        ? { outer: '#0f766e', stroke: '#99f6e4', inner: '#04211f', ring: '#2dd4bf' }
        : shape === 'petr-gear'
        ? { outer: '#57534e', stroke: '#e7e5e4', inner: '#1c1917', ring: '#a8a29e' }
        : shape === 'medu-gear'
        ? { outer: '#065f46', stroke: '#6ee7b7', inner: '#022c22', ring: '#10b981' }
        : shape === 'khim-gear'
        ? { outer: '#991b1b', stroke: '#fca5a5', inner: '#2a0505', ring: '#ef4444' }
        : shape === 'alar-gear'
        ? { outer: '#0369a1', stroke: '#bae6fd', inner: '#082f49', ring: '#38bdf8' }
        : shape === 'vekt-gear'
        ? { outer: '#a21caf', stroke: '#f5d0fe', inner: '#2e1065', ring: '#e879f9' }
        : shape === 'pris-gear'
        ? { outer: '#64748b', stroke: '#ffffff', inner: '#0f172a', ring: '#e2e8f0' }
        : shape === 'nix-gear'
        ? { outer: '#5b21b6', stroke: '#c4b5fd', inner: '#1e1033', ring: '#7c3aed' }
        : shape === 'bori-gear'
        ? { outer: '#78350f', stroke: '#fcd34d', inner: '#2b1503', ring: '#b45309' }
        : shape === 'aeli-gear'
        ? { outer: '#065f46', stroke: '#a7f3d0', inner: '#022c22', ring: '#059669' }
        : shape === 'malc-gear'
        ? { outer: '#581c87', stroke: '#d8b4fe', inner: '#17052b', ring: '#9333ea' }
        : shape === 'igni-gear'
        ? { outer: '#c2410c', stroke: '#ffedd5', inner: '#2c0d04', ring: '#fb923c' }
        : shape === 'vwng-gear'
        ? { outer: '#1e0b3b', stroke: '#f3e8ff', inner: '#0f0521', ring: '#c084fc' }
        : shape === 'cind-gear'
        ? { outer: '#450a0a', stroke: '#fed7aa', inner: '#1f0505', ring: '#f97316' }
        : shape === 'bslt-gear'
        ? { outer: '#451a03', stroke: '#fde68a', inner: '#1c0b02', ring: '#f59e0b' }
        : shape === 'slrn-gear'
        ? { outer: '#422006', stroke: '#fef9c3', inner: '#1a0e02', ring: '#eab308' }
        : shape === 'plag-gear'
        ? { outer: '#052e16', stroke: '#bbf7d0', inner: '#02170a', ring: '#22c55e' }
        : shape === 'nyx-gear'
        ? { outer: '#2e1065', stroke: '#e9d5ff', inner: '#120729', ring: '#a855f7' }
        : shape === 'thorn-gear'
        ? { outer: '#022c22', stroke: '#a7f3d0', inner: '#011711', ring: '#10b981' }
        : shape === 'kryo-gear'
        ? { outer: '#083344', stroke: '#a5f3fc', inner: '#041a24', ring: '#22d3ee' }
        : shape === 'aure-gear'
        ? { outer: '#422006', stroke: '#fef08a', inner: '#1c0d02', ring: '#facc15' }
        : shape === 'vcal-gear'
        ? { outer: '#0f172a', stroke: '#bfdbfe', inner: '#060c1a', ring: '#3b82f6' }
        : shape === 'sylph-gear'
        ? { outer: '#042f2e', stroke: '#ccfbf1', inner: '#021a19', ring: '#14b8a6' }
        : shape === 'vorg-gear'
        ? { outer: '#052e16', stroke: '#bbf7d0', inner: '#02170b', ring: '#22c55e' }
        : shape === 'astr-gear'
        ? { outer: '#0f172a', stroke: '#bfdbfe', inner: '#060c1a', ring: '#3b82f6' }
        : shape === 'mala-gear'
        ? { outer: '#450a0a', stroke: '#fecaca', inner: '#1c0404', ring: '#ef4444' }
        : shape === 'drak-gear'
        ? { outer: '#450a0a', stroke: '#fed7aa', inner: '#1f0604', ring: '#f97316' }
        : shape === 'val-gear'
        ? { outer: '#422006', stroke: '#fef9c3', inner: '#1c1204', ring: '#eab308' }
        : shape === 'umb-gear'
        ? { outer: '#2e1065', stroke: '#e9d5ff', inner: '#120729', ring: '#a855f7' }
        : shape === 'tide-gear'
        ? { outer: '#16334a', stroke: '#bae6fd', inner: '#0a1a29', ring: '#38bdf8' }
        : shape === 'zephyr-gear'
        ? { outer: '#133e38', stroke: '#99f6e4', inner: '#071f1c', ring: '#2dd4bf' }
        : shape === 'howl-gear'
        ? { outer: '#2c193e', stroke: '#e9d5ff', inner: '#130a1c', ring: '#a855f7' }
        : shape === 'vow-cog'
        ? { outer: '#453321', stroke: '#fed7aa', inner: '#1c130b', ring: '#f97316' }
        : shape === 'pyre-cog'
        ? { outer: '#421a15', stroke: '#fed7aa', inner: '#1a0705', ring: '#fb923c' }
        : shape === 'terra-gear'
        ? { outer: '#47382b', stroke: '#fde68a', inner: '#1f1811', ring: '#f59e0b' }
        : shape === 'blight-gear'
        ? { outer: '#14291d', stroke: '#bbf7d0', inner: '#08140d', ring: '#22c55e' }
        : shape === 'dawn-gear'
        ? { outer: '#4f3d16', stroke: '#fef9c3', inner: '#1c1507', ring: '#facc15' }
        : shape === 'dusk-gear'
        ? { outer: '#271b47', stroke: '#e9d5ff', inner: '#0f0a1f', ring: '#a855f7' }
        : { outer: '#421418', stroke: '#fecaca', inner: '#170709', ring: '#ef4444' };
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: `drop-shadow(0 3px 9px ${gearTheme.ring}66)` }}
      >
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full">
          <path
            d="M27 3h10l2 7.2a22 22 0 0 1 5.4 2.2l6.2-3.9 7.1 7.1-3.9 6.2a22 22 0 0 1 2.2 5.4L61 27v10l-7.2 2a22 22 0 0 1-2.2 5.4l3.9 6.2-7.1 7.1-6.2-3.9a22 22 0 0 1-5.4 2.2L37 61H27l-2-7.2a22 22 0 0 1-5.4-2.2l-6.2 3.9-7.1-7.1 3.9-6.2a22 22 0 0 1-2.2-5.4L3 37V27l7.2-2a22 22 0 0 1 2.2-5.4l-3.9-6.2 7.1-7.1 6.2 3.9a22 22 0 0 1 5.4-2.2Z"
            fill={gearTheme.outer}
            stroke={gearTheme.stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="20.5" fill={gearTheme.inner} stroke={gearTheme.ring} strokeWidth="1.6" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  // Winged power styles (Lv 4 variants)
  if (
    shape === 'terra-winged' ||
    shape === 'blight-winged' ||
    shape === 'dawn-winged' ||
    shape === 'dusk-winged' ||
    shape === 'crimson-winged' ||
    shape === 'tide-wings' ||
    shape === 'zephyr-wings' ||
    shape === 'howl-wings' ||
    shape === 'vow-dynamo' ||
    shape === 'pyre-wings' ||
    shape === 'drak-wing' ||
    shape === 'val-wing' ||
    shape === 'umb-wing' ||
    shape === 'sylph-wing' ||
    shape === 'vorg-wing' ||
    shape === 'astr-wing' ||
    shape === 'mala-wing' ||
    shape === 'nyx-wing' ||
    shape === 'thorn-wing' ||
    shape === 'kryo-wing' ||
    shape === 'aure-wing' ||
    shape === 'vcal-wing' ||
    shape === 'vwng-wing' ||
    shape === 'cind-wing' ||
    shape === 'bslt-wing' ||
    shape === 'slrn-wing' ||
    shape === 'plag-wing' ||
    shape === 'rftw-wing' ||
    shape === 'glac-wing' ||
    shape === 'morg-wing' ||
    shape === 'kenj-wing' ||
    shape === 'thal-wing' ||
    shape === 'vesp-wing' ||
    shape === 'kair-wing' ||
    shape === 'ursa-wing' ||
    shape === 'rave-wing' ||
    shape === 'lumi-wing' ||
    shape === 'vant-wing' ||
    shape === 'chel-wing' ||
    shape === 'kits-wing' ||
    shape === 'arac-wing' ||
    shape === 'cele-wing' ||
    shape === 'halv-wing' ||
    shape === 'sekh-wing' ||
    shape === 'myce-wing' ||
    shape === 'neph-wing' ||
    shape === 'goro-wing' ||
    shape === 'neri-wing' ||
    shape === 'vals-wing' ||
    shape === 'uros-wing' ||
    shape === 'somn-wing' ||
    shape === 'antl-wing' ||
    shape === 'kark-wing' ||
    shape === 'lili-wing' ||
    shape === 'vexh-wing' ||
    shape === 'zafi-wing' ||
    shape === 'elka-wing' ||
    shape === 'bris-wing' ||
    shape === 'noct-wing' ||
    shape === 'loko-wing' ||
    shape === 'aeri-wing' ||
    shape === 'petr-wing' ||
    shape === 'medu-wing' ||
    shape === 'khim-wing' ||
    shape === 'alar-wing' ||
    shape === 'vekt-wing' ||
    shape === 'pris-wing' ||
    shape === 'nix-wing' ||
    shape === 'bori-wing' ||
    shape === 'aeli-wing' ||
    shape === 'malc-wing' ||
    shape === 'igni-wing'
  ) {
    const wingTheme =
      shape === 'rftw-wing'
        ? { wing: '#1e1b4b', stroke: '#e0f2fe', core: '#090d1f', ring: '#38bdf8' }
        : shape === 'glac-wing'
        ? { wing: '#083344', stroke: '#cffafe', core: '#041a24', ring: '#22d3ee' }
        : shape === 'morg-wing'
        ? { wing: '#2e1065', stroke: '#e9d5ff', core: '#150826', ring: '#4ade80' }
        : shape === 'kenj-wing'
        ? { wing: '#082f49', stroke: '#bae6fd', core: '#04101f', ring: '#facc15' }
        : shape === 'thal-wing'
        ? { wing: '#134e4a', stroke: '#5eead4', core: '#04211f', ring: '#2dd4bf' }
        : shape === 'vesp-wing'
        ? { wing: '#881337', stroke: '#fda4af', core: '#2a060d', ring: '#fb7185' }
        : shape === 'kair-wing'
        ? { wing: '#92400e', stroke: '#fcd34d', core: '#2b1503', ring: '#fbbf24' }
        : shape === 'ursa-wing'
        ? { wing: '#14532d', stroke: '#86efac', core: '#052e16', ring: '#f59e0b' }
        : shape === 'rave-wing'
        ? { wing: '#164e63', stroke: '#a5f3fc', core: '#04202b', ring: '#facc15' }
        : shape === 'lumi-wing'
        ? { wing: '#854d0e', stroke: '#fde68a', core: '#2e1904', ring: '#fef08a' }
        : shape === 'vant-wing'
        ? { wing: '#9a3412', stroke: '#fdba74', core: '#2c0d04', ring: '#fbbf24' }
        : shape === 'chel-wing'
        ? { wing: '#0c4a6e', stroke: '#7dd3fc', core: '#041e2e', ring: '#4ade80' }
        : shape === 'kits-wing'
        ? { wing: '#5b21b6', stroke: '#c4b5fd', core: '#1e1033', ring: '#fde047' }
        : shape === 'arac-wing'
        ? { wing: '#581c87', stroke: '#d8b4fe', core: '#17052b', ring: '#84cc16' }
        : shape === 'cele-wing'
        ? { wing: '#b45309', stroke: '#fde68a', core: '#2b1503', ring: '#7dd3fc' }
        : shape === 'halv-wing'
        ? { wing: '#7c2d12', stroke: '#bae6fd', core: '#220a03', ring: '#38bdf8' }
        : shape === 'sekh-wing'
        ? { wing: '#92400e', stroke: '#fcd34d', core: '#2e1904', ring: '#2dd4bf' }
        : shape === 'myce-wing'
        ? { wing: '#86198f', stroke: '#f0abfc', core: '#2a0a2e', ring: '#a3e635' }
        : shape === 'neph-wing'
        ? { wing: '#3730a3', stroke: '#a5b4fc', core: '#0d0b2e', ring: '#f9a8d4' }
        : shape === 'goro-wing'
        ? { wing: '#991b1b', stroke: '#fca5a5', core: '#2a0505', ring: '#f59e0b' }
        : shape === 'neri-wing'
        ? { wing: '#075985', stroke: '#7dd3fc', core: '#041e33', ring: '#facc15' }
        : shape === 'vals-wing'
        ? { wing: '#be185d', stroke: '#fbcfe8', core: '#33061c', ring: '#fbbf24' }
        : shape === 'uros-wing'
        ? { wing: '#3f6212', stroke: '#bef264', core: '#1a2e05', ring: '#f97316' }
        : shape === 'somn-wing'
        ? { wing: '#4338ca', stroke: '#c7d2fe', core: '#141036', ring: '#fde68a' }
        : shape === 'antl-wing'
        ? { wing: '#7c2d12', stroke: '#fdba74', core: '#220a03', ring: '#5eead4' }
        : shape === 'kark-wing'
        ? { wing: '#155e75', stroke: '#a5f3fc', core: '#04252e', ring: '#facc15' }
        : shape === 'lili-wing'
        ? { wing: '#9d174d', stroke: '#f9a8d4', core: '#2e0714', ring: '#fb923c' }
        : shape === 'vexh-wing'
        ? { wing: '#334155', stroke: '#cbd5e1', core: '#0f172a', ring: '#a855f7' }
        : shape === 'zafi-wing'
        ? { wing: '#be123c', stroke: '#fecdd3', core: '#2a060f', ring: '#2dd4bf' }
        : shape === 'elka-wing'
        ? { wing: '#14532d', stroke: '#bbf7d0', core: '#052e16', ring: '#fbbf24' }
        : shape === 'bris-wing'
        ? { wing: '#713f12', stroke: '#fde68a', core: '#241203', ring: '#f97316' }
        : shape === 'noct-wing'
        ? { wing: '#1d4ed8', stroke: '#dbeafe', core: '#0b1e3a', ring: '#fde68a' }
        : shape === 'loko-wing'
        ? { wing: '#44403c', stroke: '#d6d3d1', core: '#1c1917', ring: '#fb923c' }
        : shape === 'aeri-wing'
        ? { wing: '#0f766e', stroke: '#99f6e4', core: '#04211f', ring: '#facc15' }
        : shape === 'petr-wing'
        ? { wing: '#57534e', stroke: '#e7e5e4', core: '#1c1917', ring: '#34d399' }
        : shape === 'medu-wing'
        ? { wing: '#065f46', stroke: '#6ee7b7', core: '#022c22', ring: '#a3e635' }
        : shape === 'khim-wing'
        ? { wing: '#991b1b', stroke: '#fca5a5', core: '#2a0505', ring: '#f59e0b' }
        : shape === 'alar-wing'
        ? { wing: '#0369a1', stroke: '#bae6fd', core: '#082f49', ring: '#fde68a' }
        : shape === 'vekt-wing'
        ? { wing: '#a21caf', stroke: '#f5d0fe', core: '#2e1065', ring: '#22d3ee' }
        : shape === 'pris-wing'
        ? { wing: '#64748b', stroke: '#ffffff', core: '#0f172a', ring: '#f472b6' }
        : shape === 'nix-wing'
        ? { wing: '#5b21b6', stroke: '#c4b5fd', core: '#1e1033', ring: '#f472b6' }
        : shape === 'bori-wing'
        ? { wing: '#78350f', stroke: '#fcd34d', core: '#2b1503', ring: '#38bdf8' }
        : shape === 'aeli-wing'
        ? { wing: '#065f46', stroke: '#a7f3d0', core: '#022c22', ring: '#fbbf24' }
        : shape === 'malc-wing'
        ? { wing: '#581c87', stroke: '#d8b4fe', core: '#17052b', ring: '#ef4444' }
        : shape === 'igni-wing'
        ? { wing: '#c2410c', stroke: '#ffedd5', core: '#2c0d04', ring: '#fde047' }
        : shape === 'vwng-wing'
        ? { wing: '#1e0b3b', stroke: '#f3e8ff', core: '#0f0521', ring: '#22d3ee' }
        : shape === 'cind-wing'
        ? { wing: '#450a0a', stroke: '#ffedd5', core: '#1f0505', ring: '#f97316' }
        : shape === 'bslt-wing'
        ? { wing: '#451a03', stroke: '#fef3c7', core: '#1c0b02', ring: '#f59e0b' }
        : shape === 'slrn-wing'
        ? { wing: '#422006', stroke: '#fefce8', core: '#1a0e02', ring: '#facc15' }
        : shape === 'plag-wing'
        ? { wing: '#052e16', stroke: '#dcfce7', core: '#02170a', ring: '#a3e635' }
        : shape === 'nyx-wing'
        ? { wing: '#2e1065', stroke: '#f3e8ff', core: '#120729', ring: '#c084fc' }
        : shape === 'thorn-wing'
        ? { wing: '#022c22', stroke: '#d1fae5', core: '#011711', ring: '#34d399' }
        : shape === 'kryo-wing'
        ? { wing: '#083344', stroke: '#cffafe', core: '#041a24', ring: '#22d3ee' }
        : shape === 'aure-wing'
        ? { wing: '#422006', stroke: '#fef9c3', core: '#1c0d02', ring: '#facc15' }
        : shape === 'vcal-wing'
        ? { wing: '#0f172a', stroke: '#dbeafe', core: '#060c1a', ring: '#f43f5e' }
        : shape === 'sylph-wing'
        ? { wing: '#042f2e', stroke: '#f0fdfa', core: '#021a19', ring: '#2dd4bf' }
        : shape === 'vorg-wing'
        ? { wing: '#052e16', stroke: '#dcfce7', core: '#02170b', ring: '#22c55e' }
        : shape === 'astr-wing'
        ? { wing: '#0f172a', stroke: '#dbeafe', core: '#060c1a', ring: '#3b82f6' }
        : shape === 'mala-wing'
        ? { wing: '#450a0a', stroke: '#fee2e2', core: '#1c0404', ring: '#ef4444' }
        : shape === 'drak-wing'
        ? { wing: '#450a0a', stroke: '#ffedd5', core: '#1f0604', ring: '#ea580c' }
        : shape === 'val-wing'
        ? { wing: '#422006', stroke: '#ffffff', core: '#1c1204', ring: '#facc15' }
        : shape === 'umb-wing'
        ? { wing: '#2e1065', stroke: '#f3e8ff', core: '#120729', ring: '#a855f7' }
        : shape === 'tide-wings'
        ? { wing: '#16334a', stroke: '#e0f2fe', core: '#0a1a29', ring: '#38bdf8' }
        : shape === 'zephyr-wings'
        ? { wing: '#133e38', stroke: '#ccfbf1', core: '#071f1c', ring: '#2dd4bf' }
        : shape === 'howl-wings'
        ? { wing: '#2c193e', stroke: '#f3e8ff', core: '#130a1c', ring: '#c084fc' }
        : shape === 'vow-dynamo'
        ? { wing: '#453321', stroke: '#ffedd5', core: '#1c130b', ring: '#fb923c' }
        : shape === 'pyre-wings'
        ? { wing: '#451815', stroke: '#ffedd5', core: '#1a0705', ring: '#f97316' }
        : shape === 'terra-winged'
        ? { wing: '#47382b', stroke: '#fef08a', core: '#1f1811', ring: '#f59e0b' }
        : shape === 'blight-winged'
        ? { wing: '#152e20', stroke: '#dcfce7', core: '#08140d', ring: '#4ade80' }
        : shape === 'dawn-winged'
        ? { wing: '#574318', stroke: '#fefce8', core: '#241b09', ring: '#facc15' }
        : shape === 'dusk-winged'
        ? { wing: '#291c4d', stroke: '#f3e8ff', core: '#110b24', ring: '#c084fc' }
        : { wing: '#451519', stroke: '#fee2e2', core: '#170709', ring: '#ef4444' };
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: `drop-shadow(0 3px 10px ${wingTheme.ring}66)` }}
      >
        <svg viewBox="0 0 76 64" className="absolute -inset-x-[12%] inset-y-0 w-[124%] h-full overflow-visible">
          <path d="M22 28 C12 24, 3 16, 1 6 C11 10, 19 14, 26 20 Z" fill={wingTheme.wing} stroke={wingTheme.stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M54 28 C64 24, 73 16, 75 6 C65 10, 57 14, 50 20 Z" fill={wingTheme.wing} stroke={wingTheme.stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="38" cy="34" r="22" fill={wingTheme.core} stroke={wingTheme.stroke} strokeWidth="2.2" />
          <circle cx="38" cy="34" r="18.5" fill="none" stroke={wingTheme.ring} strokeWidth="1.2" />
        </svg>
        <div className="relative flex flex-col items-center justify-center pt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  // Heater shield power styles (Lv 5 variants)
  if (
    shape === 'terra-bulwark' ||
    shape === 'blight-shield' ||
    shape === 'dawn-aegis' ||
    shape === 'dusk-shield' ||
    shape === 'crimson-shield' ||
    shape === 'tide-bulwark' ||
    shape === 'zephyr-shield' ||
    shape === 'howl-shield' ||
    shape === 'vow-rampart' ||
    shape === 'pyre-shield' ||
    shape === 'drak-shield' ||
    shape === 'val-shield' ||
    shape === 'umb-shield' ||
    shape === 'sylph-shield' ||
    shape === 'vorg-shield' ||
    shape === 'astr-shield' ||
    shape === 'mala-shield' ||
    shape === 'nyx-shield' ||
    shape === 'thorn-shield' ||
    shape === 'kryo-shield' ||
    shape === 'aure-shield' ||
    shape === 'vcal-shield' ||
    shape === 'vwng-shield' ||
    shape === 'cind-shield' ||
    shape === 'bslt-shield' ||
    shape === 'slrn-shield' ||
    shape === 'plag-shield' ||
    shape === 'rftw-shield' ||
    shape === 'glac-shield' ||
    shape === 'morg-shield' ||
    shape === 'kenj-shield' ||
    shape === 'thal-shield' ||
    shape === 'vesp-shield' ||
    shape === 'kair-shield' ||
    shape === 'ursa-shield' ||
    shape === 'rave-shield' ||
    shape === 'lumi-shield' ||
    shape === 'vant-shield' ||
    shape === 'chel-shield' ||
    shape === 'kits-shield' ||
    shape === 'arac-shield' ||
    shape === 'cele-shield' ||
    shape === 'halv-shield' ||
    shape === 'sekh-shield' ||
    shape === 'myce-shield' ||
    shape === 'neph-shield' ||
    shape === 'goro-shield' ||
    shape === 'neri-shield' ||
    shape === 'vals-shield' ||
    shape === 'uros-shield' ||
    shape === 'somn-shield' ||
    shape === 'antl-shield' ||
    shape === 'kark-shield' ||
    shape === 'lili-shield' ||
    shape === 'vexh-shield' ||
    shape === 'zafi-shield' ||
    shape === 'elka-shield' ||
    shape === 'bris-shield' ||
    shape === 'noct-shield' ||
    shape === 'loko-shield' ||
    shape === 'aeri-shield' ||
    shape === 'petr-shield' ||
    shape === 'medu-shield' ||
    shape === 'khim-shield' ||
    shape === 'alar-shield' ||
    shape === 'vekt-shield' ||
    shape === 'pris-shield' ||
    shape === 'nix-shield' ||
    shape === 'bori-shield' ||
    shape === 'aeli-shield' ||
    shape === 'malc-shield' ||
    shape === 'igni-shield'
  ) {
    const shieldTheme =
      shape === 'rftw-shield'
        ? { outer: '#1e1b4b', stroke: '#c084fc', inner: '#090d1f', trim: '#38bdf8' }
        : shape === 'glac-shield'
        ? { outer: '#082f49', stroke: '#fcd34d', inner: '#041a24', trim: '#0891b2' }
        : shape === 'morg-shield'
        ? { outer: '#14532d', stroke: '#d8b4fe', inner: '#02170a', trim: '#22c55e' }
        : shape === 'kenj-shield'
        ? { outer: '#164e63', stroke: '#bae6fd', inner: '#04101f', trim: '#38bdf8' }
        : shape === 'thal-shield'
        ? { outer: '#115e59', stroke: '#5eead4', inner: '#04211f', trim: '#14b8a6' }
        : shape === 'vesp-shield'
        ? { outer: '#881337', stroke: '#fda4af', inner: '#2a060d', trim: '#e11d48' }
        : shape === 'kair-shield'
        ? { outer: '#92400e', stroke: '#fcd34d', inner: '#2b1503', trim: '#f59e0b' }
        : shape === 'ursa-shield'
        ? { outer: '#14532d', stroke: '#86efac', inner: '#052e16', trim: '#16a34a' }
        : shape === 'rave-shield'
        ? { outer: '#155e75', stroke: '#a5f3fc', inner: '#04202b', trim: '#06b6d4' }
        : shape === 'lumi-shield'
        ? { outer: '#854d0e', stroke: '#fde68a', inner: '#2e1904', trim: '#eab308' }
        : shape === 'vant-shield'
        ? { outer: '#9a3412', stroke: '#fdba74', inner: '#2c0d04', trim: '#f97316' }
        : shape === 'chel-shield'
        ? { outer: '#075985', stroke: '#7dd3fc', inner: '#041e2e', trim: '#0284c7' }
        : shape === 'kits-shield'
        ? { outer: '#5b21b6', stroke: '#c4b5fd', inner: '#1e1033', trim: '#8b5cf6' }
        : shape === 'arac-shield'
        ? { outer: '#581c87', stroke: '#d8b4fe', inner: '#17052b', trim: '#a855f7' }
        : shape === 'cele-shield'
        ? { outer: '#b45309', stroke: '#fde68a', inner: '#2b1503', trim: '#fbbf24' }
        : shape === 'halv-shield'
        ? { outer: '#9a3412', stroke: '#bae6fd', inner: '#220a03', trim: '#ea580c' }
        : shape === 'sekh-shield'
        ? { outer: '#92400e', stroke: '#fcd34d', inner: '#2e1904', trim: '#d97706' }
        : shape === 'myce-shield'
        ? { outer: '#86198f', stroke: '#f0abfc', inner: '#2a0a2e', trim: '#d946ef' }
        : shape === 'neph-shield'
        ? { outer: '#3730a3', stroke: '#a5b4fc', inner: '#0d0b2e', trim: '#6366f1' }
        : shape === 'goro-shield'
        ? { outer: '#991b1b', stroke: '#fca5a5', inner: '#2a0505', trim: '#dc2626' }
        : shape === 'neri-shield'
        ? { outer: '#075985', stroke: '#7dd3fc', inner: '#041e33', trim: '#0ea5e9' }
        : shape === 'vals-shield'
        ? { outer: '#be185d', stroke: '#fbcfe8', inner: '#33061c', trim: '#f472b6' }
        : shape === 'uros-shield'
        ? { outer: '#3f6212', stroke: '#bef264', inner: '#1a2e05', trim: '#65a30d' }
        : shape === 'somn-shield'
        ? { outer: '#4338ca', stroke: '#c7d2fe', inner: '#141036', trim: '#818cf8' }
        : shape === 'antl-shield'
        ? { outer: '#7c2d12', stroke: '#fdba74', inner: '#220a03', trim: '#c2410c' }
        : shape === 'kark-shield'
        ? { outer: '#155e75', stroke: '#a5f3fc', inner: '#04252e', trim: '#22d3ee' }
        : shape === 'lili-shield'
        ? { outer: '#9d174d', stroke: '#f9a8d4', inner: '#2e0714', trim: '#db2777' }
        : shape === 'vexh-shield'
        ? { outer: '#334155', stroke: '#cbd5e1', inner: '#0f172a', trim: '#64748b' }
        : shape === 'zafi-shield'
        ? { outer: '#be123c', stroke: '#fecdd3', inner: '#2a060f', trim: '#fb7185' }
        : shape === 'elka-shield'
        ? { outer: '#14532d', stroke: '#bbf7d0', inner: '#052e16', trim: '#16a34a' }
        : shape === 'bris-shield'
        ? { outer: '#713f12', stroke: '#fde68a', inner: '#241203', trim: '#a16207' }
        : shape === 'noct-shield'
        ? { outer: '#1d4ed8', stroke: '#dbeafe', inner: '#0b1e3a', trim: '#93c5fd' }
        : shape === 'loko-shield'
        ? { outer: '#44403c', stroke: '#d6d3d1', inner: '#1c1917', trim: '#78716c' }
        : shape === 'aeri-shield'
        ? { outer: '#0f766e', stroke: '#99f6e4', inner: '#04211f', trim: '#2dd4bf' }
        : shape === 'petr-shield'
        ? { outer: '#57534e', stroke: '#e7e5e4', inner: '#1c1917', trim: '#a8a29e' }
        : shape === 'medu-shield'
        ? { outer: '#065f46', stroke: '#6ee7b7', inner: '#022c22', trim: '#10b981' }
        : shape === 'khim-shield'
        ? { outer: '#b91c1c', stroke: '#fca5a5', inner: '#2a0505', trim: '#ef4444' }
        : shape === 'alar-shield'
        ? { outer: '#0369a1', stroke: '#bae6fd', inner: '#082f49', trim: '#38bdf8' }
        : shape === 'vekt-shield'
        ? { outer: '#a21caf', stroke: '#f5d0fe', inner: '#2e1065', trim: '#e879f9' }
        : shape === 'pris-shield'
        ? { outer: '#64748b', stroke: '#ffffff', inner: '#0f172a', trim: '#e2e8f0' }
        : shape === 'nix-shield'
        ? { outer: '#5b21b6', stroke: '#c4b5fd', inner: '#1e1033', trim: '#7c3aed' }
        : shape === 'bori-shield'
        ? { outer: '#78350f', stroke: '#fcd34d', inner: '#2b1503', trim: '#b45309' }
        : shape === 'aeli-shield'
        ? { outer: '#065f46', stroke: '#a7f3d0', inner: '#022c22', trim: '#059669' }
        : shape === 'malc-shield'
        ? { outer: '#581c87', stroke: '#d8b4fe', inner: '#17052b', trim: '#9333ea' }
        : shape === 'igni-shield'
        ? { outer: '#c2410c', stroke: '#ffedd5', inner: '#2c0d04', trim: '#fb923c' }
        : shape === 'vwng-shield'
        ? { outer: '#1e0b3b', stroke: '#a5f3fc', inner: '#0f0521', trim: '#7e22ce' }
        : shape === 'cind-shield'
        ? { outer: '#450a0a', stroke: '#fed7aa', inner: '#1f0505', trim: '#ea580c' }
        : shape === 'bslt-shield'
        ? { outer: '#451a03', stroke: '#fde68a', inner: '#1c0b02', trim: '#d97706' }
        : shape === 'slrn-shield'
        ? { outer: '#422006', stroke: '#bae6fd', inner: '#1a0e02', trim: '#eab308' }
        : shape === 'plag-shield'
        ? { outer: '#052e16', stroke: '#d9f99d', inner: '#02170a', trim: '#16a34a' }
        : shape === 'nyx-shield'
        ? { outer: '#2e1065', stroke: '#d8b4fe', inner: '#120729', trim: '#9333ea' }
        : shape === 'thorn-shield'
        ? { outer: '#022c22', stroke: '#6ee7b7', inner: '#011711', trim: '#059669' }
        : shape === 'kryo-shield'
        ? { outer: '#083344', stroke: '#67e8f9', inner: '#041a24', trim: '#0891b2' }
        : shape === 'aure-shield'
        ? { outer: '#422006', stroke: '#fef08a', inner: '#1c0d02', trim: '#ca8a04' }
        : shape === 'vcal-shield'
        ? { outer: '#0f172a', stroke: '#93c5fd', inner: '#060c1a', trim: '#2563eb' }
        : shape === 'sylph-shield'
        ? { outer: '#042f2e', stroke: '#99f6e4', inner: '#021a19', trim: '#14b8a6' }
        : shape === 'vorg-shield'
        ? { outer: '#052e16', stroke: '#86efac', inner: '#02170b', trim: '#16a34a' }
        : shape === 'astr-shield'
        ? { outer: '#0f172a', stroke: '#93c5fd', inner: '#060c1a', trim: '#2563eb' }
        : shape === 'mala-shield'
        ? { outer: '#450a0a', stroke: '#fca5a5', inner: '#1c0404', trim: '#dc2626' }
        : shape === 'drak-shield'
        ? { outer: '#450a0a', stroke: '#fdba74', inner: '#1f0604', trim: '#dc2626' }
        : shape === 'val-shield'
        ? { outer: '#422006', stroke: '#fef08a', inner: '#1c1204', trim: '#ca8a04' }
        : shape === 'umb-shield'
        ? { outer: '#2e1065', stroke: '#ddd6fe', inner: '#120729', trim: '#9333ea' }
        : shape === 'tide-bulwark'
        ? { outer: '#13283c', stroke: '#7dd3fc', inner: '#071420', trim: '#0284c7' }
        : shape === 'zephyr-shield'
        ? { outer: '#0f312c', stroke: '#5eead4', inner: '#051815', trim: '#14b8a6' }
        : shape === 'howl-shield'
        ? { outer: '#241433', stroke: '#c084fc', inner: '#0f0617', trim: '#9333ea' }
        : shape === 'vow-rampart'
        ? { outer: '#3b2b1a', stroke: '#fdba74', inner: '#170f07', trim: '#ea580c' }
        : shape === 'pyre-shield'
        ? { outer: '#38120e', stroke: '#fdba74', inner: '#140403', trim: '#ea580c' }
        : shape === 'terra-bulwark'
        ? { outer: '#3b2e22', stroke: '#fde68a', inner: '#17120c', trim: '#f97316' }
        : shape === 'blight-shield'
        ? { outer: '#14291d', stroke: '#86efac', inner: '#07120c', trim: '#22c55e' }
        : shape === 'dawn-aegis'
        ? { outer: '#4a3813', stroke: '#fef08a', inner: '#171207', trim: '#facc15' }
        : shape === 'dusk-shield'
        ? { outer: '#241842', stroke: '#ddd6fe', inner: '#0b0817', trim: '#c084fc' }
        : { outer: '#3d1216', stroke: '#fca5a5', inner: '#120607', trim: '#ef4444' };
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: `drop-shadow(0 3px 10px ${shieldTheme.trim}66)` }}
      >
        <svg viewBox="0 0 60 64" className="absolute inset-0 w-full h-full">
          <path d="M8 7h44v23c0 15.5-9.5 25-22 30C17.5 55 8 45.5 8 30V7z" fill={shieldTheme.outer} stroke={shieldTheme.stroke} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12.5 11.5h35v18c0 12.2-7.3 19.8-17.5 24-10.2-4.2-17.5-11.8-17.5-24v-18z" fill={shieldTheme.inner} stroke={shieldTheme.trim} strokeWidth="1.2" />
        </svg>
        <div className="relative flex flex-col items-center justify-center -mt-0.5">
          {labelEl}
          {numEl}
        </div>
      </div>
    );
  }

  // Starburst crown power styles (Lv 6 variants)
  if (
    shape === 'terra-caldera' ||
    shape === 'blight-hydra' ||
    shape === 'dawn-celestial' ||
    shape === 'dusk-astral' ||
    shape === 'crimson-infernal' ||
    shape === 'tide-star' ||
    shape === 'zephyr-star' ||
    shape === 'howl-star' ||
    shape === 'vow-star' ||
    shape === 'pyre-star' ||
    shape === 'drak-star' ||
    shape === 'val-star' ||
    shape === 'umb-star' ||
    shape === 'sylph-star' ||
    shape === 'vorg-star' ||
    shape === 'astr-star' ||
    shape === 'mala-star' ||
    shape === 'nyx-star' ||
    shape === 'thorn-star' ||
    shape === 'kryo-star' ||
    shape === 'aure-star' ||
    shape === 'vcal-star' ||
    shape === 'vwng-star' ||
    shape === 'cind-star' ||
    shape === 'bslt-star' ||
    shape === 'slrn-star' ||
    shape === 'plag-star' ||
    shape === 'rftw-star' ||
    shape === 'glac-star' ||
    shape === 'morg-star' ||
    shape === 'kenj-star' ||
    shape === 'thal-star' ||
    shape === 'vesp-star' ||
    shape === 'kair-star' ||
    shape === 'ursa-star' ||
    shape === 'rave-star' ||
    shape === 'lumi-star' ||
    shape === 'vant-star' ||
    shape === 'chel-star' ||
    shape === 'kits-star' ||
    shape === 'arac-star' ||
    shape === 'cele-star' ||
    shape === 'halv-star' ||
    shape === 'sekh-star' ||
    shape === 'myce-star' ||
    shape === 'neph-star' ||
    shape === 'goro-star' ||
    shape === 'neri-star' ||
    shape === 'vals-star' ||
    shape === 'uros-star' ||
    shape === 'somn-star' ||
    shape === 'antl-star' ||
    shape === 'kark-star' ||
    shape === 'lili-star' ||
    shape === 'vexh-star' ||
    shape === 'zafi-star' ||
    shape === 'elka-star' ||
    shape === 'bris-star' ||
    shape === 'noct-star' ||
    shape === 'loko-star' ||
    shape === 'aeri-star' ||
    shape === 'petr-star' ||
    shape === 'medu-star' ||
    shape === 'khim-star' ||
    shape === 'alar-star' ||
    shape === 'vekt-star' ||
    shape === 'pris-star' ||
    shape === 'nix-star' ||
    shape === 'bori-star' ||
    shape === 'aeli-star' ||
    shape === 'malc-star' ||
    shape === 'igni-star'
  ) {
    const starTheme =
      shape === 'rftw-star'
        ? { rays: '#1e1b4b', stroke: '#ffffff', core: '#090d1f', ring: '#38bdf8' }
        : shape === 'glac-star'
        ? { rays: '#082f49', stroke: '#ffffff', core: '#041a24', ring: '#22d3ee' }
        : shape === 'morg-star'
        ? { rays: '#2e1065', stroke: '#ffffff', core: '#150826', ring: '#4ade80' }
        : shape === 'kenj-star'
        ? { rays: '#082f49', stroke: '#ffffff', core: '#04101f', ring: '#facc15' }
        : shape === 'thal-star'
        ? { rays: '#134e4a', stroke: '#ffffff', core: '#04211f', ring: '#2dd4bf' }
        : shape === 'vesp-star'
        ? { rays: '#881337', stroke: '#ffffff', core: '#2a060d', ring: '#fb7185' }
        : shape === 'kair-star'
        ? { rays: '#92400e', stroke: '#ffffff', core: '#2b1503', ring: '#fbbf24' }
        : shape === 'ursa-star'
        ? { rays: '#14532d', stroke: '#ffffff', core: '#052e16', ring: '#f59e0b' }
        : shape === 'rave-star'
        ? { rays: '#164e63', stroke: '#ffffff', core: '#04202b', ring: '#facc15' }
        : shape === 'lumi-star'
        ? { rays: '#854d0e', stroke: '#ffffff', core: '#2e1904', ring: '#fef08a' }
        : shape === 'vant-star'
        ? { rays: '#9a3412', stroke: '#ffffff', core: '#2c0d04', ring: '#fbbf24' }
        : shape === 'chel-star'
        ? { rays: '#0c4a6e', stroke: '#ffffff', core: '#041e2e', ring: '#4ade80' }
        : shape === 'kits-star'
        ? { rays: '#5b21b6', stroke: '#ffffff', core: '#1e1033', ring: '#fde047' }
        : shape === 'arac-star'
        ? { rays: '#581c87', stroke: '#ffffff', core: '#17052b', ring: '#84cc16' }
        : shape === 'cele-star'
        ? { rays: '#b45309', stroke: '#ffffff', core: '#2b1503', ring: '#7dd3fc' }
        : shape === 'halv-star'
        ? { rays: '#7c2d12', stroke: '#ffffff', core: '#220a03', ring: '#38bdf8' }
        : shape === 'sekh-star'
        ? { rays: '#92400e', stroke: '#ffffff', core: '#2e1904', ring: '#2dd4bf' }
        : shape === 'myce-star'
        ? { rays: '#86198f', stroke: '#ffffff', core: '#2a0a2e', ring: '#a3e635' }
        : shape === 'neph-star'
        ? { rays: '#3730a3', stroke: '#ffffff', core: '#0d0b2e', ring: '#f9a8d4' }
        : shape === 'goro-star'
        ? { rays: '#991b1b', stroke: '#ffffff', core: '#2a0505', ring: '#f59e0b' }
        : shape === 'neri-star'
        ? { rays: '#075985', stroke: '#ffffff', core: '#041e33', ring: '#facc15' }
        : shape === 'vals-star'
        ? { rays: '#be185d', stroke: '#ffffff', core: '#33061c', ring: '#fbbf24' }
        : shape === 'uros-star'
        ? { rays: '#3f6212', stroke: '#ffffff', core: '#1a2e05', ring: '#f97316' }
        : shape === 'somn-star'
        ? { rays: '#4338ca', stroke: '#ffffff', core: '#141036', ring: '#fde68a' }
        : shape === 'antl-star'
        ? { rays: '#7c2d12', stroke: '#ffffff', core: '#220a03', ring: '#5eead4' }
        : shape === 'kark-star'
        ? { rays: '#155e75', stroke: '#ffffff', core: '#04252e', ring: '#facc15' }
        : shape === 'lili-star'
        ? { rays: '#9d174d', stroke: '#ffffff', core: '#2e0714', ring: '#fb923c' }
        : shape === 'vexh-star'
        ? { rays: '#334155', stroke: '#ffffff', core: '#0f172a', ring: '#a855f7' }
        : shape === 'zafi-star'
        ? { rays: '#be123c', stroke: '#ffffff', core: '#2a060f', ring: '#2dd4bf' }
        : shape === 'elka-star'
        ? { rays: '#14532d', stroke: '#ffffff', core: '#052e16', ring: '#fbbf24' }
        : shape === 'bris-star'
        ? { rays: '#713f12', stroke: '#ffffff', core: '#241203', ring: '#f97316' }
        : shape === 'noct-star'
        ? { rays: '#1d4ed8', stroke: '#ffffff', core: '#0b1e3a', ring: '#fde68a' }
        : shape === 'loko-star'
        ? { rays: '#44403c', stroke: '#ffffff', core: '#1c1917', ring: '#fb923c' }
        : shape === 'aeri-star'
        ? { rays: '#0f766e', stroke: '#ffffff', core: '#04211f', ring: '#facc15' }
        : shape === 'petr-star'
        ? { rays: '#57534e', stroke: '#ffffff', core: '#1c1917', ring: '#34d399' }
        : shape === 'medu-star'
        ? { rays: '#065f46', stroke: '#ffffff', core: '#022c22', ring: '#a3e635' }
        : shape === 'khim-star'
        ? { rays: '#991b1b', stroke: '#ffffff', core: '#2a0505', ring: '#f59e0b' }
        : shape === 'alar-star'
        ? { rays: '#0369a1', stroke: '#ffffff', core: '#082f49', ring: '#fde68a' }
        : shape === 'vekt-star'
        ? { rays: '#a21caf', stroke: '#ffffff', core: '#2e1065', ring: '#22d3ee' }
        : shape === 'pris-star'
        ? { rays: '#64748b', stroke: '#ffffff', core: '#0f172a', ring: '#f472b6' }
        : shape === 'nix-star'
        ? { rays: '#5b21b6', stroke: '#ffffff', core: '#1e1033', ring: '#f472b6' }
        : shape === 'bori-star'
        ? { rays: '#78350f', stroke: '#ffffff', core: '#2b1503', ring: '#38bdf8' }
        : shape === 'aeli-star'
        ? { rays: '#065f46', stroke: '#ffffff', core: '#022c22', ring: '#fbbf24' }
        : shape === 'malc-star'
        ? { rays: '#581c87', stroke: '#ffffff', core: '#17052b', ring: '#ef4444' }
        : shape === 'igni-star'
        ? { rays: '#c2410c', stroke: '#ffffff', core: '#2c0d04', ring: '#fde047' }
        : shape === 'vwng-star'
        ? { rays: '#1e0b3b', stroke: '#ffffff', core: '#0f0521', ring: '#22d3ee' }
        : shape === 'cind-star'
        ? { rays: '#450a0a', stroke: '#ffffff', core: '#1f0505', ring: '#f97316' }
        : shape === 'bslt-star'
        ? { rays: '#451a03', stroke: '#ffffff', core: '#1c0b02', ring: '#f59e0b' }
        : shape === 'slrn-star'
        ? { rays: '#422006', stroke: '#ffffff', core: '#1a0e02', ring: '#facc15' }
        : shape === 'plag-star'
        ? { rays: '#052e16', stroke: '#ffffff', core: '#02170a', ring: '#4ade80' }
        : shape === 'nyx-star'
        ? { rays: '#2e1065', stroke: '#ffffff', core: '#120729', ring: '#c084fc' }
        : shape === 'thorn-star'
        ? { rays: '#022c22', stroke: '#ffffff', core: '#011711', ring: '#34d399' }
        : shape === 'kryo-star'
        ? { rays: '#083344', stroke: '#ffffff', core: '#041a24', ring: '#22d3ee' }
        : shape === 'aure-star'
        ? { rays: '#422006', stroke: '#ffffff', core: '#1c0d02', ring: '#facc15' }
        : shape === 'vcal-star'
        ? { rays: '#0f172a', stroke: '#ffffff', core: '#060c1a', ring: '#f43f5e' }
        : shape === 'sylph-star'
        ? { rays: '#042f2e', stroke: '#ffffff', core: '#021a19', ring: '#5eead4' }
        : shape === 'vorg-star'
        ? { rays: '#052e16', stroke: '#ffffff', core: '#02170b', ring: '#4ade80' }
        : shape === 'astr-star'
        ? { rays: '#0f172a', stroke: '#ffffff', core: '#060c1a', ring: '#60a5fa' }
        : shape === 'mala-star'
        ? { rays: '#450a0a', stroke: '#ffffff', core: '#1c0404', ring: '#f87171' }
        : shape === 'drak-star'
        ? { rays: '#450a0a', stroke: '#fff7ed', core: '#1f0604', ring: '#f97316' }
        : shape === 'val-star'
        ? { rays: '#422006', stroke: '#ffffff', core: '#1c1204', ring: '#facc15' }
        : shape === 'umb-star'
        ? { rays: '#2e1065', stroke: '#ffffff', core: '#120729', ring: '#c084fc' }
        : shape === 'tide-star'
        ? { rays: '#193952', stroke: '#f0f9ff', core: '#071522', ring: '#38bdf8' }
        : shape === 'zephyr-star'
        ? { rays: '#13473f', stroke: '#f0fdfa', core: '#041d19', ring: '#2dd4bf' }
        : shape === 'howl-star'
        ? { rays: '#331c47', stroke: '#faf5ff', core: '#12071c', ring: '#a855f7' }
        : shape === 'vow-star'
        ? { rays: '#4d3924', stroke: '#fff7ed', core: '#1c1209', ring: '#f97316' }
        : shape === 'pyre-star'
        ? { rays: '#4a1b15', stroke: '#fff7ed', core: '#170503', ring: '#fb923c' }
        : shape === 'terra-caldera'
        ? { rays: '#403020', stroke: '#fffbeb', core: '#170f08', ring: '#f97316' }
        : shape === 'blight-hydra'
        ? { rays: '#11291b', stroke: '#ecfdf5', core: '#06170d', ring: '#4ade80' }
        : shape === 'dawn-celestial'
        ? { rays: '#543f14', stroke: '#ffffff', core: '#211704', ring: '#facc15' }
        : shape === 'dusk-astral'
        ? { rays: '#251747', stroke: '#ffffff', core: '#0f0621', ring: '#c084fc' }
        : { rays: '#3d0f14', stroke: '#ffffff', core: '#1c0507', ring: '#ef4444' };
    return (
      <div
        className="relative flex flex-col items-center justify-center shrink-0"
        style={{ ...boxStyle, filter: `drop-shadow(0 3px 12px ${starTheme.ring}88)` }}
      >
        <svg viewBox="0 0 68 68" className="absolute -inset-[8%] w-[116%] h-[116%]">
          <polygon
            points="34,1 40,16 56,8 49,25 67,34 49,43 56,60 40,52 34,67 28,52 12,60 19,43 1,34 19,25 12,8 28,16"
            fill={starTheme.rays}
            stroke={starTheme.stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="34" r="19" fill={starTheme.core} stroke={starTheme.ring} strokeWidth="2" />
        </svg>
        {labelEl}
        {numEl}
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-full flex flex-col items-center justify-center border-2 shrink-0"
      style={{
        ...boxStyle,
        borderColor: powerSpec.borderColor,
        background: powerSpec.gradient,
        boxShadow: powerSpec.shadow,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 inset-x-2 h-2 rounded-full bg-gradient-to-b from-white/40 to-transparent"
      />
      {labelEl}
      {numEl}
    </div>
  );
};
