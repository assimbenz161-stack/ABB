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

      {/* ================= EVO L1: BASIC RECTANGLE (Riveted Dark Steel Corners) ================= */}
      {shape === 'evo-l1-rectangle' && (
        <>
          <div className="pointer-events-none absolute inset-[2px] border border-[#94a3b8]/45" />
          {[
            'top-[2px] left-[2px]',
            'top-[2px] right-[2px]',
            'bottom-[2px] left-[2px]',
            'bottom-[2px] right-[2px]',
          ].map((pos, idx) => (
            <span
              key={idx}
              className={`absolute ${pos} ${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#9aa3b2] border border-[#1e2430]`}
            />
          ))}
        </>
      )}

      {/* ================= EVO L2: CHAMFERED ANGLES ================= */}
      {shape === 'evo-l2-chamfered' && (
        <>
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="1,18 1,9 9,1 18,1 18,6 11,6 6,11 6,18"
                fill="#475161"
                stroke="#cbd5e1"
                strokeWidth="1.4"
              />
              <line x1="3" y1="11" x2="11" y2="3" stroke="#e2e8f0" strokeWidth="1.3" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EVO L3: NOTCHED GEOMETRY ================= */}
      {shape === 'evo-l3-notched' && (
        <>
          <svg
            viewBox="0 0 80 16"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[5px]' : '-top-[6px]'} ${crestW}`}
          >
            <polygon points="10,14 18,4 62,4 70,14" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
            <rect x="30" y="6" width="20" height="4" fill="#64748b" />
          </svg>
          <svg
            viewBox="0 0 80 16"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[5px]' : '-bottom-[6px]'} ${crestW}`}
          >
            <polygon points="10,2 18,12 62,12 70,2" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
            <rect x="30" y="6" width="20" height="4" fill="#64748b" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 20 44"
                className={`absolute ${compact ? '-left-[6px]' : '-left-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="4,4 16,10 11,22 16,34 4,40" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
              </svg>
              <svg
                viewBox="0 0 20 44"
                className={`absolute ${compact ? '-right-[6px]' : '-right-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="16,4 4,10 9,22 4,34 16,40" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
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
                points="2,20 2,8 8,2 20,2 20,7 11,7 7,11 7,20"
                fill="#334155"
                stroke="#cbd5e1"
                strokeWidth="1.3"
              />
              <polygon points="3,3 9,3 3,9" fill="#94a3b8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EVO L4: WINGED SILHOUETTE ================= */}
      {shape === 'evo-l4-winged' && (
        <>
          <svg
            viewBox="0 0 88 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[6px]' : '-top-[8px]'} ${crestW}`}
          >
            <polygon points="6,16 20,4 68,4 82,16 58,14 44,7 30,14" fill="#3b4454" stroke="#cbd5e1" strokeWidth="1.3" />
          </svg>
          <svg
            viewBox="0 0 88 18"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[6px]' : '-bottom-[8px]'} ${crestW}`}
          >
            <polygon points="6,2 20,14 68,14 82,2 58,4 44,11 30,4" fill="#3b4454" stroke="#cbd5e1" strokeWidth="1.3" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="18,6 10,14 2,22 10,30 18,38 15,22" fill="#475569" stroke="#e2e8f0" strokeWidth="1.3" />
              </svg>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,6 14,14 22,22 14,30 6,38 9,22" fill="#475569" stroke="#e2e8f0" strokeWidth="1.3" />
              </svg>
            </>
          )}
          {[
            'top-[-4px] left-[-4px]',
            'top-[-4px] right-[-4px] scale-x-[-1]',
            'bottom-[-4px] left-[-4px] scale-y-[-1]',
            'bottom-[-4px] right-[-4px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="1,24 1,10 6,1 22,1 16,6 8,8 6,17"
                fill="#475569"
                stroke="#e2e8f0"
                strokeWidth="1.3"
              />
            </svg>
          ))}
        </>
      )}

      {/* ================= EVO L5: TIERED BATTLE-SHIELD ================= */}
      {shape === 'evo-l5-battle-shield' && (
        <>
          <svg
            viewBox="0 0 96 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}
          >
            <polygon points="8,18 22,5 74,5 88,18 66,15 48,8 30,15" fill="#334155" stroke="#e2e8f0" strokeWidth="1.4" />
            <polygon points="34,12 48,3 62,12 48,16" fill="#64748b" stroke="#f8fafc" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[7px]' : '-bottom-[9px]'} ${crestW}`}
          >
            <polygon points="6,2 24,14 48,20 72,14 90,2 62,6 48,14 34,6" fill="#334155" stroke="#e2e8f0" strokeWidth="1.4" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 26 48"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[13px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="20,4 12,14 2,24 12,34 20,44 15,24" fill="#3b4454" stroke="#e2e8f0" strokeWidth="1.4" />
                <polygon points="15,16 8,24 15,32 19,24" fill="#94a3b8" />
              </svg>
              <svg
                viewBox="0 0 26 48"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[13px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 14,14 24,24 14,34 6,44 11,24" fill="#3b4454" stroke="#e2e8f0" strokeWidth="1.4" />
                <polygon points="11,16 18,24 11,32 7,24" fill="#94a3b8" />
              </svg>
            </>
          )}
          {[
            'top-[-4px] left-[-4px]',
            'top-[-4px] right-[-4px] scale-x-[-1]',
            'bottom-[-4px] left-[-4px] scale-y-[-1]',
            'bottom-[-4px] right-[-4px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 36 36" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,26 2,11 10,2 26,2 22,8 12,8 8,13 8,22"
                fill="#334155"
                stroke="#e2e8f0"
                strokeWidth="1.4"
              />
              <polygon points="5,5 12,5 5,12" fill="#cbd5e1" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EVO L6: MYTHIC APEX SHAPE ================= */}
      {shape === 'evo-l6-mythic-apex' && (
        <>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[12px]'} ${crestW}`}
          >
            <polygon points="4,22 22,12 36,16 48,2 60,16 74,12 92,22 64,19 48,11 32,19" fill="#2b3342" stroke="#e2e8f0" strokeWidth="1.4" />
            <polygon points="48,4 54,12 48,19 42,12" fill="#94a3b8" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[9px]' : '-bottom-[12px]'} ${crestW}`}
          >
            <polygon points="4,2 22,12 36,8 48,22 60,8 74,12 92,2 64,5 48,13 32,5" fill="#2b3342" stroke="#e2e8f0" strokeWidth="1.4" />
            <polygon points="48,5 54,12 48,20 42,12" fill="#94a3b8" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-left-[11px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#2b3342" stroke="#f1f5f9" strokeWidth="1.4" />
                <polygon points="16,18 6,26 16,34 20,26" fill="#cbd5e1" />
              </svg>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-right-[11px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#2b3342" stroke="#f1f5f9" strokeWidth="1.4" />
                <polygon points="12,18 22,26 12,34 8,26" fill="#cbd5e1" />
              </svg>
            </>
          )}
          {[
            'top-[-6px] left-[-6px]',
            'top-[-6px] right-[-6px] scale-x-[-1]',
            'bottom-[-6px] left-[-6px] scale-y-[-1]',
            'bottom-[-6px] right-[-6px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,28 7,15 1,2 15,7 28,2 19,10 11,11 10,19"
                fill="#2b3342"
                stroke="#f8fafc"
                strokeWidth="1.4"
              />
              <polygon points="5,5 12,8 8,12" fill="#e2e8f0" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EMBER L1: BASIC RECTANGLE (Charcoal Riveted Iron Frame) ================= */}
      {shape === 'ember-l1-rectangle' && (
        <>
          <div className="pointer-events-none absolute inset-[2px] border border-[#a8a29e]/45" />
          {[
            'top-[2px] left-[2px]',
            'top-[2px] right-[2px]',
            'bottom-[2px] left-[2px]',
            'bottom-[2px] right-[2px]',
          ].map((pos, idx) => (
            <span
              key={idx}
              className={`absolute ${pos} ${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-[#a8a29e] border border-[#1c1917]`}
            />
          ))}
        </>
      )}

      {/* ================= EMBER L2: CHAMFERED ANGLES ================= */}
      {shape === 'ember-l2-chamfered' && (
        <>
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="1,19 1,9 9,1 19,1 19,6 11,6 6,11 6,19"
                fill="#44403c"
                stroke="#d6d3d1"
                strokeWidth="1.4"
              />
              <line x1="3" y1="11" x2="11" y2="3" stroke="#f5f5f4" strokeWidth="1.3" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EMBER L3: NOTCHED GEOMETRY ================= */}
      {shape === 'ember-l3-notched' && (
        <>
          <svg
            viewBox="0 0 84 16"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[5px]' : '-top-[6px]'} ${crestW}`}
          >
            <polygon points="8,14 17,4 67,4 76,14" fill="#292524" stroke="#d6d3d1" strokeWidth="1.3" />
            <rect x="29" y="6" width="26" height="4" fill="#78716c" />
          </svg>
          <svg
            viewBox="0 0 84 16"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[5px]' : '-bottom-[6px]'} ${crestW}`}
          >
            <polygon points="8,2 17,12 67,12 76,2" fill="#292524" stroke="#d6d3d1" strokeWidth="1.3" />
            <rect x="29" y="6" width="26" height="4" fill="#78716c" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 20 44"
                className={`absolute ${compact ? '-left-[6px]' : '-left-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="4,4 16,10 11,22 16,34 4,40" fill="#292524" stroke="#d6d3d1" strokeWidth="1.3" />
              </svg>
              <svg
                viewBox="0 0 20 44"
                className={`absolute ${compact ? '-right-[6px]' : '-right-[8px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="16,4 4,10 9,22 4,34 16,40" fill="#292524" stroke="#d6d3d1" strokeWidth="1.3" />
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
                points="2,21 2,8 8,2 21,2 21,7 11,7 7,11 7,21"
                fill="#292524"
                stroke="#d6d3d1"
                strokeWidth="1.3"
              />
              <polygon points="3,3 9,3 3,9" fill="#a8a29e" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EMBER L4: DEMON WINGED SILHOUETTE ================= */}
      {shape === 'ember-l4-demon-wings' && (
        <>
          {/* Curved bat-wing shoulder arches at top-left & top-right */}
          {[
            'top-[-7px] left-[-10px]',
            'top-[-7px] right-[-10px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg
              key={`top-${idx}`}
              viewBox="0 0 42 44"
              className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}
            >
              <path
                d="M14 40 C6 30, 3 18, 9 6 C18 9, 28 7, 38 3 L32 10 L21 12 L15 22 L17 34 Z"
                fill="#332e2a"
                stroke="#d6d3d1"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M12 10 C10 18, 11 26, 15 32" fill="none" stroke="#a8a29e" strokeWidth="1" />
            </svg>
          ))}

          {/* Flared wing bottom corners */}
          {[
            'bottom-[-5px] left-[-6px]',
            'bottom-[-5px] right-[-6px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg key={`bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <path
                d="M3 10 L6 24 L1 32 L18 30 L26 26 L12 24 L9 15 Z"
                fill="#332e2a"
                stroke="#d6d3d1"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          ))}

          {/* Side iron diamond spurs */}
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="18,6 10,14 2,22 10,30 18,38 15,22" fill="#44403c" stroke="#e7e5e4" strokeWidth="1.3" />
              </svg>
              <svg
                viewBox="0 0 24 44"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,6 14,14 22,22 14,30 6,38 9,22" fill="#44403c" stroke="#e7e5e4" strokeWidth="1.3" />
              </svg>
            </>
          )}
        </>
      )}

      {/* ================= EMBER L5: TIERED BATTLE-SHIELD ================= */}
      {shape === 'ember-l5-battle-shield' && (
        <>
          <svg
            viewBox="0 0 96 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}
          >
            <polygon points="8,18 22,5 74,5 88,18 66,15 48,8 30,15" fill="#292524" stroke="#e7e5e4" strokeWidth="1.4" />
            <polygon points="34,12 48,3 62,12 48,16" fill="#78716c" stroke="#fafaf9" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[7px]' : '-bottom-[9px]'} ${crestW}`}
          >
            <polygon points="6,2 24,14 48,20 72,14 90,2 62,6 48,14 34,6" fill="#292524" stroke="#e7e5e4" strokeWidth="1.4" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 26 48"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[13px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="20,4 12,14 2,24 12,34 20,44 15,24" fill="#3b3530" stroke="#e7e5e4" strokeWidth="1.4" />
                <polygon points="15,16 8,24 15,32 19,24" fill="#a8a29e" />
              </svg>
              <svg
                viewBox="0 0 26 48"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[13px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 14,14 24,24 14,34 6,44 11,24" fill="#3b3530" stroke="#e7e5e4" strokeWidth="1.4" />
                <polygon points="11,16 18,24 11,32 7,24" fill="#a8a29e" />
              </svg>
            </>
          )}
          {[
            'top-[-4px] left-[-4px]',
            'top-[-4px] right-[-4px] scale-x-[-1]',
            'bottom-[-4px] left-[-4px] scale-y-[-1]',
            'bottom-[-4px] right-[-4px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 36 36" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,26 2,11 10,2 26,2 22,8 12,8 8,13 8,22"
                fill="#292524"
                stroke="#e7e5e4"
                strokeWidth="1.4"
              />
              <polygon points="5,5 12,5 5,12" fill="#d6d3d1" />
            </svg>
          ))}
        </>
      )}

      {/* ================= EMBER L6: MYTHIC APEX SHAPE ================= */}
      {shape === 'ember-l6-mythic-apex' && (
        <>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[12px]'} ${crestW}`}
          >
            <polygon points="4,22 22,12 36,16 48,2 60,16 74,12 92,22 64,19 48,11 32,19" fill="#292524" stroke="#f5f5f4" strokeWidth="1.4" />
            <polygon points="48,4 54,12 48,19 42,12" fill="#a8a29e" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[9px]' : '-bottom-[12px]'} ${crestW}`}
          >
            <polygon points="4,2 22,12 36,8 48,22 60,8 74,12 92,2 64,5 48,13 32,5" fill="#292524" stroke="#f5f5f4" strokeWidth="1.4" />
            <polygon points="48,5 54,12 48,20 42,12" fill="#a8a29e" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-left-[11px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#292524" stroke="#fafaf9" strokeWidth="1.4" />
                <polygon points="16,18 6,26 16,34 20,26" fill="#d6d3d1" />
              </svg>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-right-[11px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#292524" stroke="#fafaf9" strokeWidth="1.4" />
                <polygon points="12,18 22,26 12,34 8,26" fill="#d6d3d1" />
              </svg>
            </>
          )}
          {[
            'top-[-6px] left-[-6px]',
            'top-[-6px] right-[-6px] scale-x-[-1]',
            'bottom-[-6px] left-[-6px] scale-y-[-1]',
            'bottom-[-6px] right-[-6px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,28 7,15 1,2 15,7 28,2 19,10 11,11 10,19"
                fill="#292524"
                stroke="#ffffff"
                strokeWidth="1.4"
              />
              <polygon points="5,5 12,8 8,12" fill="#e7e5e4" />
            </svg>
          ))}
        </>
      )}

      {/* ================= FROST L1: CRYSTAL SLATE ================= */}
      {shape === 'frost-l1-crystal' && (
        <>
          <div className="pointer-events-none absolute inset-[2px] border border-[#93c5fd]/40" />
          {[
            'top-[2px] left-[2px]',
            'top-[2px] right-[2px]',
            'bottom-[2px] left-[2px]',
            'bottom-[2px] right-[2px]',
          ].map((pos, idx) => (
            <span
              key={idx}
              className={`absolute ${pos} ${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rotate-45 bg-[#bae6fd] border border-[#1e3a5f]`}
            />
          ))}
        </>
      )}

      {/* ================= FROST L2: GLACIAL CHAMFER ================= */}
      {shape === 'frost-l2-chamfer' && (
        <>
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,22 2,10 10,2 22,2 22,7 12,7 7,12 7,22"
                fill="#223247"
                stroke="#bae6fd"
                strokeWidth="1.4"
              />
              <polygon points="4,12 12,4 15,6 6,15" fill="#7dd3fc" opacity="0.7" />
            </svg>
          ))}
        </>
      )}

      {/* ================= FROST L3: RUNE SPIRE ================= */}
      {shape === 'frost-l3-spire' && (
        <>
          <svg
            viewBox="0 0 88 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}
          >
            <polygon points="10,19 26,11 44,2 62,11 78,19 56,16 44,9 32,16" fill="#1e2d40" stroke="#bae6fd" strokeWidth="1.3" />
            <polygon points="44,4 49,12 44,18 39,12" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.9" />
          </svg>
          <svg
            viewBox="0 0 88 20"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[6px]' : '-bottom-[8px]'} ${crestW}`}
          >
            <polygon points="14,3 30,11 44,18 58,11 74,3 54,6 44,12 34,6" fill="#1e2d40" stroke="#bae6fd" strokeWidth="1.3" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 22 46"
                className={`absolute ${compact ? '-left-[7px]' : '-left-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="14,3 20,14 14,23 20,32 14,43 4,23" fill="#1e2d40" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="13,15 17,23 13,31 7,23" fill="#38bdf8" opacity="0.85" />
              </svg>
              <svg
                viewBox="0 0 22 46"
                className={`absolute ${compact ? '-right-[7px]' : '-right-[10px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="8,3 2,14 8,23 2,32 8,43 18,23" fill="#1e2d40" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="9,15 15,23 9,31 5,23" fill="#38bdf8" opacity="0.85" />
              </svg>
            </>
          )}
          {[
            'top-[-3px] left-[-3px]',
            'top-[-3px] right-[-3px] scale-x-[-1]',
            'bottom-[-3px] left-[-3px] scale-y-[-1]',
            'bottom-[-3px] right-[-3px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,23 2,9 9,2 23,2 19,7 11,7 7,11 7,19" fill="#1e2d40" stroke="#bae6fd" strokeWidth="1.3" />
              <polygon points="4,4 10,4 4,10" fill="#7dd3fc" />
            </svg>
          ))}
        </>
      )}

      {/* ================= FROST L4: FROST WINGS ================= */}
      {shape === 'frost-l4-winged' && (
        <>
          <svg
            viewBox="0 0 92 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[11px]'} ${crestW}`}
          >
            <polygon points="12,19 28,10 46,2 64,10 80,19 56,15 46,8 36,15" fill="#1b2b3e" stroke="#e0f2fe" strokeWidth="1.3" />
            <polygon points="46,4 52,12 46,19 40,12" fill="#38bdf8" stroke="#f0f9ff" strokeWidth="1" />
          </svg>
          {[
            'top-[-7px] left-[-10px]',
            'top-[-7px] right-[-10px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg key={`fw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path
                d="M15 40 L7 25 L3 10 L14 14 L22 4 L29 9 L39 4 L30 14 L18 16 L15 26 Z"
                fill="#203247"
                stroke="#bae6fd"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon points="12,14 21,9 18,17" fill="#7dd3fc" opacity="0.75" />
            </svg>
          ))}
          {[
            'bottom-[-5px] left-[-6px]',
            'bottom-[-5px] right-[-6px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg key={`fw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#203247" stroke="#bae6fd" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 48"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#203247" stroke="#e0f2fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#38bdf8" />
              </svg>
              <svg
                viewBox="0 0 24 48"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#203247" stroke="#e0f2fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#38bdf8" />
              </svg>
            </>
          )}
        </>
      )}

      {/* ================= FROST L5: ARCTIC BASTION ================= */}
      {shape === 'frost-l5-bastion' && (
        <>
          <svg
            viewBox="0 0 100 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}
          >
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#1a293b" stroke="#e0f2fe" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}
          >
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#1a293b" stroke="#e0f2fe" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#7dd3fc" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#203247" stroke="#e0f2fe" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#38bdf8" />
              </svg>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#203247" stroke="#e0f2fe" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#38bdf8" />
              </svg>
            </>
          )}
          {[
            'top-[-5px] left-[-5px]',
            'top-[-5px] right-[-5px] scale-x-[-1]',
            'bottom-[-5px] left-[-5px] scale-y-[-1]',
            'bottom-[-5px] right-[-5px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22"
                fill="#1b2a3c"
                stroke="#e0f2fe"
                strokeWidth="1.4"
              />
              <polygon points="5,5 13,5 5,13" fill="#7dd3fc" />
            </svg>
          ))}
        </>
      )}

      {/* ================= FROST L6: SOVEREIGN APEX ================= */}
      {shape === 'frost-l6-sovereign' && (
        <>
          <svg
            viewBox="0 0 108 26"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}
          >
            <polygon
              points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20"
              fill="#162436"
              stroke="#f0f9ff"
              strokeWidth="1.4"
            />
            <polygon points="54,3 61,13 54,22 47,13" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.1" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#e0f2fe" />
          </svg>
          <svg
            viewBox="0 0 104 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}
          >
            <polygon
              points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6"
              fill="#162436"
              stroke="#f0f9ff"
              strokeWidth="1.4"
            />
            <polygon points="52,5 58,13 52,20 46,13" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 30 56"
                className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#18273a" stroke="#f0f9ff" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.8" />
              </svg>
              <svg
                viewBox="0 0 30 56"
                className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#18273a" stroke="#f0f9ff" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.8" />
              </svg>
            </>
          )}
          {[
            'top-[-7px] left-[-7px]',
            'top-[-7px] right-[-7px] scale-x-[-1]',
            'bottom-[-7px] left-[-7px] scale-y-[-1]',
            'bottom-[-7px] right-[-7px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20"
                fill="#162436"
                stroke="#ffffff"
                strokeWidth="1.4"
              />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOLT L1: STORM CONDUIT ================= */}
      {shape === 'volt-l1-conduit' && (
        <>
          {[
            'top-[2px] left-[2px]',
            'top-[2px] right-[2px]',
            'bottom-[2px] left-[2px]',
            'bottom-[2px] right-[2px]',
          ].map((pos, idx) => (
            <span
              key={idx}
              className={`absolute ${pos} w-2.5 h-2.5 rounded-[2px] rotate-45 bg-[#203047] border border-[#7dd3fc] shadow-sm`}
            />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#38bdf8] via-[#fde68a] to-[#38bdf8]" />
        </>
      )}

      {/* ================= VOLT L2: SURGE BEVEL ================= */}
      {shape === 'volt-l2-bevel' && (
        <>
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,20 1,9 9,1 20,1 16,6 9,6 6,9 6,16" fill="#23324a" stroke="#bae6fd" strokeWidth="1.4" />
              <line x1="6" y1="6" x2="11" y2="6" stroke="#fbbf24" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOLT L3: HORNED TEMPEST ================= */}
      {shape === 'volt-l3-horned' && (
        <>
          <svg
            viewBox="0 0 88 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}
          >
            <polygon points="10,20 26,11 44,2 62,11 78,20 56,16 44,7 32,16" fill="#1e2d45" stroke="#7dd3fc" strokeWidth="1.3" />
            <polygon points="44,3 48,11 44,18 40,11" fill="#fbbf24" stroke="#ffffff" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#22344d] border border-[#7dd3fc] rounded-l-md`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#22344d] border border-[#7dd3fc] rounded-r-md`} />
            </>
          )}
          {[
            'top-[-4px] left-[-4px]',
            'top-[-4px] right-[-4px] scale-x-[-1]',
            'bottom-[-4px] left-[-4px] scale-y-[-1]',
            'bottom-[-4px] right-[-4px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,24 2,10 10,2 24,2 18,8 10,8 8,10 8,18" fill="#23324a" stroke="#e0f2fe" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOLT L4: THUNDER WINGS ================= */}
      {shape === 'volt-l4-thunder-wings' && (
        <>
          <svg
            viewBox="0 0 92 22"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}
          >
            <polygon points="10,20 28,9 46,1 64,9 82,20 56,15 46,8 36,15" fill="#1b2942" stroke="#bae6fd" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#38bdf8" stroke="#fde68a" strokeWidth="1" />
          </svg>
          {[
            'top-[-7px] left-[-10px]',
            'top-[-7px] right-[-10px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg key={`vw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path
                d="M15 40 L7 25 L2 9 L14 13 L23 3 L30 9 L40 4 L30 14 L18 16 L15 26 Z"
                fill="#1f304a"
                stroke="#7dd3fc"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon points="12,14 22,8 18,17" fill="#fbbf24" opacity="0.85" />
            </svg>
          ))}
          {[
            'bottom-[-5px] left-[-6px]',
            'bottom-[-5px] right-[-6px] scale-x-[-1]',
          ].map((pos, idx) => (
            <svg key={`vw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#1f304a" stroke="#bae6fd" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 24 48"
                className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1f304a" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg
                viewBox="0 0 24 48"
                className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1f304a" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}

      {/* ================= VOLT L5: RUNE ARCHON ================= */}
      {shape === 'volt-l5-rune-archon' && (
        <>
          <svg
            viewBox="0 0 100 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}
          >
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#1a2740" stroke="#e0f2fe" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 96 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}
          >
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#1a2740" stroke="#e0f2fe" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#38bdf8" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#1e2d4a" stroke="#e0f2fe" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#38bdf8" />
              </svg>
              <svg
                viewBox="0 0 28 52"
                className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#1e2d4a" stroke="#e0f2fe" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#38bdf8" />
              </svg>
            </>
          )}
          {[
            'top-[-5px] left-[-5px]',
            'top-[-5px] right-[-5px] scale-x-[-1]',
            'bottom-[-5px] left-[-5px] scale-y-[-1]',
            'bottom-[-5px] right-[-5px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22"
                fill="#1a2740"
                stroke="#bae6fd"
                strokeWidth="1.4"
              />
              <polygon points="5,5 13,5 5,13" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOLT L6: MAELSTROM APEX ================= */}
      {shape === 'volt-l6-maelstrom' && (
        <>
          <svg
            viewBox="0 0 108 26"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}
          >
            <polygon
              points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20"
              fill="#152036"
              stroke="#e0f2fe"
              strokeWidth="1.4"
            />
            <polygon points="54,3 61,13 54,22 47,13" fill="#38bdf8" stroke="#fde68a" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg
            viewBox="0 0 104 24"
            className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}
          >
            <polygon
              points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6"
              fill="#152036"
              stroke="#e0f2fe"
              strokeWidth="1.4"
            />
            <polygon points="52,5 58,13 52,20 46,13" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg
                viewBox="0 0 30 56"
                className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#17243d" stroke="#f0f9ff" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#38bdf8" stroke="#fde68a" strokeWidth="0.9" />
              </svg>
              <svg
                viewBox="0 0 30 56"
                className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}
              >
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#17243d" stroke="#f0f9ff" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#38bdf8" stroke="#fde68a" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {[
            'top-[-7px] left-[-7px]',
            'top-[-7px] right-[-7px] scale-x-[-1]',
            'bottom-[-7px] left-[-7px] scale-y-[-1]',
            'bottom-[-7px] right-[-7px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon
                points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20"
                fill="#152036"
                stroke="#ffffff"
                strokeWidth="1.4"
              />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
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
      {frameId === 'evo-l1-rectangle' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#cbd5e1]" />
        </>
      )}
      {frameId === 'evo-l2-chamfered' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#cbd5e1] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#cbd5e1] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#cbd5e1] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#cbd5e1] -rotate-45" />
        </>
      )}
      {frameId === 'evo-l3-notched' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] left-2 right-2 h-1 bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1 h-3 bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1 h-3 bg-[#cbd5e1]" />
        </>
      )}
      {frameId === 'evo-l4-winged' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2 h-2 bg-[#e2e8f0] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2 h-2 bg-[#e2e8f0] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#cbd5e1] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#cbd5e1] rotate-45" />
        </>
      )}
      {frameId === 'evo-l5-battle-shield' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] left-1/2 -translate-x-1/2 w-3 h-1.5 bg-[#e2e8f0]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#cbd5e1]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e2e8f0]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e2e8f0]" />
        </>
      )}
      {frameId === 'evo-l6-mythic-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#ffffff]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#ffffff]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#e2e8f0] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#e2e8f0] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -left-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#f8fafc] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#f8fafc] rotate-45" />
        </>
      )}
      {frameId === 'ember-l1-rectangle' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#d6d3d1]" />
        </>
      )}
      {frameId === 'ember-l2-chamfered' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#d6d3d1] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#d6d3d1] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#d6d3d1] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#d6d3d1] -rotate-45" />
        </>
      )}
      {frameId === 'ember-l3-notched' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] left-2 right-2 h-1 bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1 h-3 bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1 h-3 bg-[#d6d3d1]" />
        </>
      )}
      {frameId === 'ember-l4-demon-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-3 bg-[#e7e5e4] -rotate-12 rounded-tl-full" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-3 bg-[#e7e5e4] rotate-12 rounded-tr-full" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#d6d3d1] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#d6d3d1] rotate-45" />
        </>
      )}
      {frameId === 'ember-l5-battle-shield' && (
        <>
          <span className="pointer-events-none absolute -top-[2px] left-1/2 -translate-x-1/2 w-3 h-1.5 bg-[#f5f5f4]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#d6d3d1]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e7e5e4]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e7e5e4]" />
        </>
      )}
      {frameId === 'ember-l6-mythic-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#ffffff]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#ffffff]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#f5f5f4] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#f5f5f4] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -left-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#fafaf9] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#fafaf9] rotate-45" />
        </>
      )}
      {frameId === 'frost-l1-crystal' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
        </>
      )}
      {frameId === 'frost-l2-chamfer' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#bae6fd] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#bae6fd] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#bae6fd] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#bae6fd] -rotate-45" />
        </>
      )}
      {frameId === 'frost-l3-spire' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#38bdf8] border border-[#e0f2fe]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#7dd3fc]" />
        </>
      )}
      {frameId === 'frost-l4-winged' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#bae6fd] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#bae6fd] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#38bdf8] rotate-45" />
        </>
      )}
      {frameId === 'frost-l5-bastion' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#38bdf8] border border-[#f0f9ff]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
        </>
      )}
      {frameId === 'frost-l6-sovereign' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#38bdf8] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -left-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#e0f2fe] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#e0f2fe] rotate-45" />
        </>
      )}
      {frameId === 'volt-l1-conduit' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#7dd3fc]" />
        </>
      )}
      {frameId === 'volt-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#7dd3fc] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#7dd3fc] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#fbbf24] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#fbbf24] -rotate-45" />
        </>
      )}
      {frameId === 'volt-l3-horned' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#fbbf24] border border-[#e0f2fe]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#7dd3fc]" />
        </>
      )}
      {frameId === 'volt-l4-thunder-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#7dd3fc] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#7dd3fc] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#fbbf24] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#fbbf24] rotate-45" />
        </>
      )}
      {frameId === 'volt-l5-rune-archon' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#fbbf24] border border-[#f0f9ff]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#38bdf8]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
        </>
      )}
      {frameId === 'volt-l6-maelstrom' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#38bdf8] border border-[#fde68a]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fbbf24]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -left-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#e0f2fe] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[4px] -translate-y-1/2 w-2.5 h-2.5 bg-[#e0f2fe] rotate-45" />
        </>
      )}
    </div>
  );
};
