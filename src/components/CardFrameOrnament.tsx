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

      {/* ================= TERRABANE L1–L6 (BASALT & MAGMA) ================= */}
      {shape === 'terra-l1-slate' && (
        <>
          {['top-[2px] left-[2px]', 'top-[2px] right-[2px]', 'bottom-[2px] left-[2px]', 'bottom-[2px] right-[2px]'].map((pos, idx) => (
            <span key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-[2px] bg-[#3b3026] border border-[#fcd34d] shadow-sm`} />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#b45309] via-[#fde68a] to-[#b45309]" />
        </>
      )}
      {shape === 'terra-l2-bevel' && (
        <>
          {[
            'top-[-2px] left-[-2px]',
            'top-[-2px] right-[-2px] scale-x-[-1]',
            'bottom-[-2px] left-[-2px] scale-y-[-1]',
            'bottom-[-2px] right-[-2px] scale-[-1]',
          ].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,20 1,9 9,1 20,1 16,6 9,6 6,9 6,16" fill="#3a2f24" stroke="#fcd34d" strokeWidth="1.4" />
              <line x1="5" y1="7" x2="12" y2="5" stroke="#f59e0b" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'terra-l3-runic' && (
        <>
          <svg viewBox="0 0 88 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}>
            <polygon points="12,20 20,8 36,10 44,2 52,10 68,8 76,20 56,17 44,11 32,17" fill="#33291f" stroke="#fde68a" strokeWidth="1.3" />
            <polygon points="44,4 48,11 44,17 40,11" fill="#f59e0b" stroke="#fffbeb" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#3a2e23] border border-[#fcd34d] rounded-l-sm`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#3a2e23] border border-[#fcd34d] rounded-r-sm`} />
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,24 2,10 10,2 24,2 18,8 10,8 8,10 8,18" fill="#33291f" stroke="#fde68a" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#d97706" />
            </svg>
          ))}
        </>
      )}
      {shape === 'terra-l4-crag-wings' && (
        <>
          <svg viewBox="0 0 92 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="10,20 26,9 46,1 66,9 82,20 56,16 46,8 36,16" fill="#2e241b" stroke="#fef08a" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#f59e0b" stroke="#fffbeb" strokeWidth="1" />
          </svg>
          {['top-[-7px] left-[-10px]', 'top-[-7px] right-[-10px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`tw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path d="M15 40 L6 23 L3 7 L16 12 L24 2 L33 10 L40 5 L28 16 L18 17 L15 27 Z" fill="#362b20" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="12,13 22,7 18,17" fill="#f59e0b" opacity="0.88" />
            </svg>
          ))}
          {['bottom-[-5px] left-[-6px]', 'bottom-[-5px] right-[-6px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`tw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#362b20" stroke="#fcd34d" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#362b20" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#362b20" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f59e0b" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'terra-l5-titan-bastion' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 22,7 38,11 50,1 62,11 78,7 94,21 66,17 50,10 34,17" fill="#2d231a" stroke="#fef3c7" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#2d231a" stroke="#fef3c7" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#f97316" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#382c21" stroke="#fef3c7" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#382c21" stroke="#fef3c7" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#f59e0b" />
              </svg>
            </>
          )}
          {['top-[-5px] left-[-5px]', 'top-[-5px] right-[-5px] scale-x-[-1]', 'bottom-[-5px] left-[-5px] scale-y-[-1]', 'bottom-[-5px] right-[-5px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22" fill="#2d231a" stroke="#fde68a" strokeWidth="1.4" />
              <polygon points="5,5 13,5 5,13" fill="#f59e0b" />
            </svg>
          ))}
        </>
      )}
      {shape === 'terra-l6-obsidian-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#261d14" stroke="#fffbeb" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#f97316" stroke="#fef08a" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#261d14" stroke="#fffbeb" strokeWidth="1.4" />
            <polygon points="52,5 58,13 52,20 46,13" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#302419" stroke="#fffbeb" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#f97316" stroke="#fde68a" strokeWidth="0.9" />
              </svg>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#302419" stroke="#fffbeb" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#f97316" stroke="#fde68a" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#261d14" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}

      {/* ================= BLIGHTFANG L1–L6 (VENOM & FANG) ================= */}
      {shape === 'blight-l1-scale' && (
        <>
          {['top-[2px] left-[2px]', 'top-[2px] right-[2px]', 'bottom-[2px] left-[2px]', 'bottom-[2px] right-[2px]'].map((pos, idx) => (
            <span key={idx} className={`absolute ${pos} w-2.5 h-2.5 rotate-45 rounded-[2px] bg-[#13291d] border border-[#4ade80] shadow-sm`} />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#16a34a] via-[#bbf7d0] to-[#16a34a]" />
        </>
      )}
      {shape === 'blight-l2-fang' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px] scale-x-[-1]', 'bottom-[-2px] left-[-2px] scale-y-[-1]', 'bottom-[-2px] right-[-2px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,22 2,9 9,2 22,1 16,6 9,6 6,9 6,16" fill="#152c1f" stroke="#86efac" strokeWidth="1.4" />
              <polygon points="4,4 11,4 4,11" fill="#22c55e" />
            </svg>
          ))}
        </>
      )}
      {shape === 'blight-l3-barbed' && (
        <>
          <svg viewBox="0 0 88 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}>
            <polygon points="10,20 26,10 44,1 62,10 78,20 56,16 44,8 32,16" fill="#12261b" stroke="#86efac" strokeWidth="1.3" />
            <polygon points="44,3 48,11 44,18 40,11" fill="#22c55e" stroke="#dcfce7" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#152c1f] border border-[#4ade80] rounded-l-md`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#152c1f] border border-[#4ade80] rounded-r-md`} />
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,25 1,10 10,1 25,2 17,8 10,8 8,10 8,17" fill="#152c1f" stroke="#bbf7d0" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#22c55e" />
            </svg>
          ))}
        </>
      )}
      {shape === 'blight-l4-viper-wings' && (
        <>
          <svg viewBox="0 0 92 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="10,20 28,9 46,1 64,9 82,20 56,15 46,8 36,15" fill="#112419" stroke="#bbf7d0" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#22c55e" stroke="#ecfdf5" strokeWidth="1" />
          </svg>
          {['top-[-7px] left-[-10px]', 'top-[-7px] right-[-10px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`bw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path d="M15 40 C9 28, 3 16, 2 5 C14 9, 24 6, 38 4 C30 14, 21 16, 15 26 Z" fill="#152b1e" stroke="#86efac" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="12,13 22,8 18,17" fill="#4ade80" opacity="0.85" />
            </svg>
          ))}
          {['bottom-[-5px] left-[-6px]', 'bottom-[-5px] right-[-6px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`bw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#152b1e" stroke="#86efac" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#152b1e" stroke="#86efac" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#4ade80" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#152b1e" stroke="#86efac" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#4ade80" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'blight-l5-plague-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#102117" stroke="#dcfce7" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#4ade80" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#102117" stroke="#dcfce7" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#22c55e" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#14291d" stroke="#dcfce7" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#4ade80" />
              </svg>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#14291d" stroke="#dcfce7" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#4ade80" />
              </svg>
            </>
          )}
          {['top-[-5px] left-[-5px]', 'top-[-5px] right-[-5px] scale-x-[-1]', 'bottom-[-5px] left-[-5px] scale-y-[-1]', 'bottom-[-5px] right-[-5px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22" fill="#102117" stroke="#86efac" strokeWidth="1.4" />
              <polygon points="5,5 13,5 5,13" fill="#4ade80" />
            </svg>
          ))}
        </>
      )}
      {shape === 'blight-l6-hydra-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0d1c13" stroke="#ecfdf5" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#0d1c13" stroke="#ecfdf5" strokeWidth="1.4" />
            <polygon points="52,5 58,13 52,20 46,13" fill="#4ade80" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#102418" stroke="#ecfdf5" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#4ade80" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#102418" stroke="#ecfdf5" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#4ade80" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0d1c13" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#4ade80" />
            </svg>
          ))}
        </>
      )}

      {/* ================= DAWNBLADE L1–L6 (IVORY & SOLAR GOLD) ================= */}
      {shape === 'dawn-l1-ivory' && (
        <>
          {['top-[2px] left-[2px]', 'top-[2px] right-[2px]', 'bottom-[2px] left-[2px]', 'bottom-[2px] right-[2px]'].map((pos, idx) => (
            <span key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full bg-[#4a3c1b] border border-[#fde047] shadow-sm`} />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#ca8a04] via-[#fef9c3] to-[#ca8a04]" />
        </>
      )}
      {shape === 'dawn-l2-gilded' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px] scale-x-[-1]', 'bottom-[-2px] left-[-2px] scale-y-[-1]', 'bottom-[-2px] right-[-2px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,20 1,9 9,1 20,1 16,6 9,6 6,9 6,16" fill="#473918" stroke="#fef08a" strokeWidth="1.4" />
              <line x1="6" y1="6" x2="12" y2="6" stroke="#facc15" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dawn-l3-sanctum' && (
        <>
          <svg viewBox="0 0 88 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}>
            <polygon points="10,20 26,11 44,1 62,11 78,20 56,16 44,7 32,16" fill="#423516" stroke="#fef08a" strokeWidth="1.3" />
            <polygon points="44,3 48,11 44,18 40,11" fill="#facc15" stroke="#ffffff" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#473918] border border-[#fde047] rounded-l-md`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#473918] border border-[#fde047] rounded-r-md`} />
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,24 2,10 10,2 24,2 18,8 10,8 8,10 8,18" fill="#423516" stroke="#fef9c3" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dawn-l4-seraph-wings' && (
        <>
          <svg viewBox="0 0 92 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="10,20 28,9 46,1 64,9 82,20 56,15 46,8 36,15" fill="#3d3013" stroke="#fef9c3" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {['top-[-7px] left-[-10px]', 'top-[-7px] right-[-10px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`dw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path d="M15 40 L7 25 L2 9 L14 13 L23 3 L30 9 L40 4 L30 14 L18 16 L15 26 Z" fill="#4a3a18" stroke="#fef08a" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="12,14 22,8 18,17" fill="#fef08a" opacity="0.88" />
            </svg>
          ))}
          {['bottom-[-5px] left-[-6px]', 'bottom-[-5px] right-[-6px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`dw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#4a3a18" stroke="#fde047" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#4a3a18" stroke="#fef08a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#4a3a18" stroke="#fef08a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'dawn-l5-temple-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#3a2d11" stroke="#fefce8" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#3a2d11" stroke="#fefce8" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#fef08a" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#473817" stroke="#fefce8" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#473817" stroke="#fefce8" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#facc15" />
              </svg>
            </>
          )}
          {['top-[-5px] left-[-5px]', 'top-[-5px] right-[-5px] scale-x-[-1]', 'bottom-[-5px] left-[-5px] scale-y-[-1]', 'bottom-[-5px] right-[-5px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22" fill="#3a2d11" stroke="#fef08a" strokeWidth="1.4" />
              <polygon points="5,5 13,5 5,13" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dawn-l6-celestial-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#36280d" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#36280d" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="52,5 58,13 52,20 46,13" fill="#fef08a" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#423110" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.9" />
              </svg>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#423110" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#36280d" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fef08a" />
            </svg>
          ))}
        </>
      )}

      {/* ================= DUSKWEAVER L1–L6 (ASTRAL & ECLIPSE) ================= */}
      {shape === 'dusk-l1-sigil' && (
        <>
          {['top-[2px] left-[2px]', 'top-[2px] right-[2px]', 'bottom-[2px] left-[2px]', 'bottom-[2px] right-[2px]'].map((pos, idx) => (
            <span key={idx} className={`absolute ${pos} w-2.5 h-2.5 rotate-45 rounded-[2px] bg-[#21183b] border border-[#c084fc] shadow-sm`} />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#7e22ce] via-[#e9d5ff] to-[#7e22ce]" />
        </>
      )}
      {shape === 'dusk-l2-eclipse' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px] scale-x-[-1]', 'bottom-[-2px] left-[-2px] scale-y-[-1]', 'bottom-[-2px] right-[-2px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,20 1,9 9,1 20,1 16,6 9,6 6,9 6,16" fill="#231940" stroke="#ddd6fe" strokeWidth="1.4" />
              <path d="M4 10 A6 6 0 0 1 10 4" fill="none" stroke="#c084fc" strokeWidth="1.3" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dusk-l3-spire' && (
        <>
          <svg viewBox="0 0 88 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}>
            <polygon points="10,20 26,11 44,1 62,11 78,20 56,16 44,7 32,16" fill="#1e1538" stroke="#ddd6fe" strokeWidth="1.3" />
            <polygon points="44,3 48,11 44,18 40,11" fill="#a855f7" stroke="#f3e8ff" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#231940] border border-[#c084fc] rounded-l-full`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#231940] border border-[#c084fc] rounded-r-full`} />
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,24 2,10 10,2 24,2 18,8 10,8 8,10 8,18" fill="#1e1538" stroke="#ede9fe" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#a855f7" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dusk-l4-astral-wings' && (
        <>
          <svg viewBox="0 0 92 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="10,20 28,9 46,1 64,9 82,20 56,15 46,8 36,15" fill="#1c1336" stroke="#ede9fe" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#c084fc" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {['top-[-7px] left-[-10px]', 'top-[-7px] right-[-10px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`dusk-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path d="M15 40 C8 28, 3 15, 2 4 C14 10, 24 6, 39 3 C29 14, 19 16, 15 26 Z" fill="#231742" stroke="#ddd6fe" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="12,14 22,8 18,17" fill="#c084fc" opacity="0.88" />
            </svg>
          ))}
          {['bottom-[-5px] left-[-6px]', 'bottom-[-5px] right-[-6px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`dusk-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#231742" stroke="#ddd6fe" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#231742" stroke="#ddd6fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#c084fc" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#231742" stroke="#ddd6fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#c084fc" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'dusk-l5-rift-bastion' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#191130" stroke="#f3e8ff" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#c084fc" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#191130" stroke="#f3e8ff" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#a855f7" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#211740" stroke="#f3e8ff" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#c084fc" />
              </svg>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#211740" stroke="#f3e8ff" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#c084fc" />
              </svg>
            </>
          )}
          {['top-[-5px] left-[-5px]', 'top-[-5px] right-[-5px] scale-x-[-1]', 'bottom-[-5px] left-[-5px] scale-y-[-1]', 'bottom-[-5px] right-[-5px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22" fill="#191130" stroke="#ddd6fe" strokeWidth="1.4" />
              <polygon points="5,5 13,5 5,13" fill="#c084fc" />
            </svg>
          ))}
        </>
      )}
      {shape === 'dusk-l6-abyssal-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#140c29" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#140c29" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="52,5 58,13 52,20 46,13" fill="#c084fc" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#1b1136" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#c084fc" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#1b1136" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#c084fc" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#140c29" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#c084fc" />
            </svg>
          ))}
        </>
      )}

      {/* ================= CRIMSONHORN L1–L6 (BLOOD IRON & HORNS) ================= */}
      {shape === 'crimson-l1-plate' && (
        <>
          {['top-[2px] left-[2px]', 'top-[2px] right-[2px]', 'bottom-[2px] left-[2px]', 'bottom-[2px] right-[2px]'].map((pos, idx) => (
            <span key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-[2px] rotate-45 bg-[#361316] border border-[#f87171] shadow-sm`} />
          ))}
          <span className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-gradient-to-r from-[#b91c1c] via-[#fecaca] to-[#b91c1c]" />
        </>
      )}
      {shape === 'crimson-l2-bevel' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px] scale-x-[-1]', 'bottom-[-2px] left-[-2px] scale-y-[-1]', 'bottom-[-2px] right-[-2px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="1,20 1,9 9,1 20,1 16,6 9,6 6,9 6,16" fill="#381418" stroke="#fca5a5" strokeWidth="1.4" />
              <polygon points="4,4 11,4 4,11" fill="#dc2626" />
            </svg>
          ))}
        </>
      )}
      {shape === 'crimson-l3-horned' && (
        <>
          <svg viewBox="0 0 88 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[8px]' : '-top-[10px]'} ${crestW}`}>
            <polygon points="8,20 20,3 34,12 44,5 54,12 68,3 80,20 56,16 44,10 32,16" fill="#331115" stroke="#fecaca" strokeWidth="1.3" />
            <polygon points="44,5 48,12 44,18 40,12" fill="#ef4444" stroke="#ffffff" strokeWidth="0.9" />
          </svg>
          {!hideSideMedallions && (
            <>
              <span className={`absolute ${compact ? '-left-[5px]' : '-left-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#381418] border border-[#f87171] rounded-l-md`} />
              <span className={`absolute ${compact ? '-right-[5px]' : '-right-[7px]'} top-1/2 -translate-y-1/2 w-3 h-7 bg-[#381418] border border-[#f87171] rounded-r-md`} />
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,24 2,10 10,2 24,2 18,8 10,8 8,10 8,18" fill="#331115" stroke="#fee2e2" strokeWidth="1.3" />
              <polygon points="4,4 12,4 4,12" fill="#ef4444" />
            </svg>
          ))}
        </>
      )}
      {shape === 'crimson-l4-blood-wings' && (
        <>
          <svg viewBox="0 0 92 22" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="10,20 26,6 38,11 46,1 54,11 66,6 82,20 56,15 46,8 36,15" fill="#2e0f12" stroke="#fee2e2" strokeWidth="1.3" />
            <polygon points="46,3 52,11 46,19 40,11" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {['top-[-7px] left-[-10px]', 'top-[-7px] right-[-10px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`cw-top-${idx}`} viewBox="0 0 44 44" className={`absolute ${pos} ${compact ? 'w-7 h-7' : 'w-10 h-10'}`}>
              <path d="M15 40 L6 23 L1 6 L15 11 L24 2 L32 9 L41 4 L29 15 L18 16 L15 26 Z" fill="#3b1317" stroke="#fca5a5" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="12,14 22,8 18,17" fill="#ef4444" opacity="0.9" />
            </svg>
          ))}
          {['bottom-[-5px] left-[-6px]', 'bottom-[-5px] right-[-6px] scale-x-[-1]'].map((pos, idx) => (
            <svg key={`cw-bot-${idx}`} viewBox="0 0 34 34" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="3,10 6,24 1,32 18,30 27,25 13,23 9,14" fill="#3b1317" stroke="#fca5a5" strokeWidth="1.3" />
            </svg>
          ))}
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#3b1317" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#ef4444" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#3b1317" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#ef4444" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'crimson-l5-warlord-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#290d10" stroke="#fef2f2" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#290d10" stroke="#fef2f2" strokeWidth="1.4" />
            <polygon points="48,9 53,14 48,19 43,14" fill="#f87171" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-left-[10px]' : '-left-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="22,4 12,15 1,26 12,37 22,48 16,32 10,26 16,20" fill="#381216" stroke="#fef2f2" strokeWidth="1.4" />
                <polygon points="16,17 6,26 16,35 20,26" fill="#ef4444" />
              </svg>
              <svg viewBox="0 0 28 52" className={`absolute ${compact ? '-right-[10px]' : '-right-[14px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,4 16,15 27,26 16,37 6,48 12,32 18,26 12,20" fill="#381216" stroke="#fef2f2" strokeWidth="1.4" />
                <polygon points="12,17 22,26 12,35 8,26" fill="#ef4444" />
              </svg>
            </>
          )}
          {['top-[-5px] left-[-5px]', 'top-[-5px] right-[-5px] scale-x-[-1]', 'bottom-[-5px] left-[-5px] scale-y-[-1]', 'bottom-[-5px] right-[-5px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 38 38" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,28 2,11 11,2 28,2 22,9 12,9 9,12 9,22" fill="#290d10" stroke="#fca5a5" strokeWidth="1.4" />
              <polygon points="5,5 13,5 5,13" fill="#ef4444" />
            </svg>
          ))}
        </>
      )}
      {shape === 'crimson-l6-abyssal-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#22090c" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
            <polygon points="54,7 57,13 54,18 51,13" fill="#ffffff" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#22090c" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="52,5 58,13 52,20 46,13" fill="#f87171" stroke="#ffffff" strokeWidth="1" />
          </svg>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-left-[12px]' : '-left-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="24,3 14,14 1,28 14,42 24,53 18,35 10,28 18,21" fill="#2e0c10" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="17,18 6,28 17,38 22,28" fill="#ef4444" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
              <svg viewBox="0 0 30 56" className={`absolute ${compact ? '-right-[12px]' : '-right-[15px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="6,3 16,14 29,28 16,42 6,53 12,35 20,28 12,21" fill="#2e0c10" stroke="#ffffff" strokeWidth="1.4" />
                <polygon points="13,18 24,28 13,38 8,28" fill="#ef4444" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
            </>
          )}
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#22090c" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#ef4444" />
            </svg>
          ))}
        </>
      )}

      {/* ================= TIDEMIR DEPTHS FRAMES (L1-L6) ================= */}
      {shape === 'tide-l1-shell' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2 h-2 rounded-full border bg-[#0369a1] border-[#7dd3fc]`} />
          ))}
        </>
      )}
      {shape === 'tide-l2-coral' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'tide-l3-abyssal' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#082f49" stroke="#7dd3fc" strokeWidth="1.2" />
          </svg>
          {!hideSideMedallions && (
            <>
              <div className={`absolute ${compact ? '-left-[6px]' : '-left-[8px]'} top-1/2 -translate-y-1/2 w-2 h-6 rounded-full bg-[#0369a1] border border-[#38bdf8]`} />
              <div className={`absolute ${compact ? '-right-[6px]' : '-right-[8px]'} top-1/2 -translate-y-1/2 w-2 h-6 rounded-full bg-[#0369a1] border border-[#38bdf8]`} />
            </>
          )}
        </>
      )}
      {shape === 'tide-l4-kraken-fins' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#083344" stroke="#67e8f9" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#06b6d4" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#083344" stroke="#67e8f9" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#06b6d4" />
              </svg>
            </>
          )}
          {['top-[-4px] left-[-4px]', 'top-[-4px] right-[-4px] scale-x-[-1]', 'bottom-[-4px] left-[-4px] scale-y-[-1]', 'bottom-[-4px] right-[-4px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,26 2,10 10,2 26,2 18,10 10,18" fill="#082f49" stroke="#67e8f9" strokeWidth="1.3" />
            </svg>
          ))}
        </>
      )}
      {shape === 'tide-l5-maelstrom-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#041f30" stroke="#bae6fd" strokeWidth="1.4" />
            <polygon points="50,3 56,12 50,20 44,12" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 96 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[8px]' : '-bottom-[10px]'} ${crestW}`}>
            <polygon points="6,2 24,14 48,22 72,14 90,2 62,6 48,14 34,6" fill="#041f30" stroke="#bae6fd" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'tide-l6-leviathan-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#021422" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1.2" />
          </svg>
          <svg viewBox="0 0 104 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-bottom-[10px]' : '-bottom-[13px]'} ${crestW}`}>
            <polygon points="4,2 22,12 38,8 52,22 66,8 82,12 100,2 68,6 52,14 36,6" fill="#021422" stroke="#ffffff" strokeWidth="1.4" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#031e33" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= ZEPHYRA TEMPEST FRAMES (L1-L6) ================= */}
      {shape === 'zephyr-l1-feather' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2 h-2 rounded-sm border bg-[#0f766e] border-[#5eead4] rotate-45`} />
          ))}
        </>
      )}
      {shape === 'zephyr-l2-arrow' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#115e59" stroke="#2dd4bf" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'zephyr-l3-storm-quiver' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#042f2e" stroke="#5eead4" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'zephyr-l4-falcon-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#022c22" stroke="#99f6e4" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#14b8a6" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#022c22" stroke="#99f6e4" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#14b8a6" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'zephyr-l5-tempest-bastion' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#042f2e" stroke="#ccfbf1" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'zephyr-l6-sky-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0d9488" stroke="#f0fdfa" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#042f2e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#2dd4bf" />
            </svg>
          ))}
        </>
      )}

      {/* ================= GRAVEHOWL NETHER FRAMES (L1-L6) ================= */}
      {shape === 'howl-l1-bone' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-sm border bg-[#581c87] border-[#c084fc] rotate-45`} />
          ))}
        </>
      )}
      {shape === 'howl-l2-fang-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'howl-l3-spectral' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1e0338" stroke="#c084fc" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'howl-l4-shadow-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1e0338" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#9333ea" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1e0338" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#9333ea" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'howl-l5-nether-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#1e0338" stroke="#e9d5ff" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'howl-l6-cerberus-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#140224" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#7e22ce" stroke="#faf5ff" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#140224" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a855f7" />
            </svg>
          ))}
        </>
      )}

      {/* ================= IRONVOW STEELFORGE FRAMES (L1-L6) ================= */}
      {shape === 'vow-l1-rivet' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#b45309] border-[#fbbf24]`} />
          ))}
        </>
      )}
      {shape === 'vow-l2-iron-plate' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#78350f" stroke="#f59e0b" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vow-l3-furnace' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#291002" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'vow-l4-steam-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#291002" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#d97706" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#291002" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#d97706" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vow-l5-dreadnought-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#1a0800" stroke="#fef3c7" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'vow-l6-colossus-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1a0800" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#b45309" stroke="#fef3c7" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1a0800" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}

      {/* ================= PYRESOUL SOLSTICE FRAMES (L1-L6) ================= */}
      {shape === 'pyre-l1-ash' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ea580c] border-[#fdba74]`} />
          ))}
        </>
      )}
      {shape === 'pyre-l2-cinder' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#9a3412" stroke="#fb923c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'pyre-l3-solar-crest' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#431407" stroke="#fdba74" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'pyre-l4-phoenix-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#431407" stroke="#fed7aa" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f97316" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#431407" stroke="#fed7aa" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f97316" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'pyre-l5-solstice-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#2d0b04" stroke="#ffedd5" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'pyre-l6-supernova-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2d0b04" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ea580c" stroke="#ffedd5" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2d0b04" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fb923c" />
            </svg>
          ))}
        </>
      )}

      {/* ================= DRAKOS INFERNO FRAMES (L1-L6) ================= */}
      {shape === 'drak-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#c2410c] border-[#fb923c]`} />
          ))}
        </>
      )}
      {shape === 'drak-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#7c2d12" stroke="#f97316" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'drak-l3-crag' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'drak-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#450a0a" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#ea580c" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#450a0a" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#ea580c" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'drak-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#290704" stroke="#ffedd5" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'drak-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#290704" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#dc2626" stroke="#fed7aa" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#290704" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f97316" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VALORIS SOLSTICE FRAMES (L1-L6) ================= */}
      {shape === 'val-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ca8a04] border-[#fef08a]`} />
          ))}
        </>
      )}
      {shape === 'val-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#854d0e" stroke="#facc15" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'val-l3-sanctum' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#422006" stroke="#fef08a" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'val-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#422006" stroke="#fef9c3" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#eab308" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#422006" stroke="#fef9c3" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#eab308" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'val-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#291804" stroke="#ffffff" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'val-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#291804" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#eab308" stroke="#fef9c3" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#291804" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}

      {/* ================= UMBRIS VOID FRAMES (L1-L6) ================= */}
      {shape === 'umb-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#6d28d9] border-[#c084fc]`} />
          ))}
        </>
      )}
      {shape === 'umb-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#4c1d95" stroke="#a855f7" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'umb-l3-spire' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e1065" stroke="#d8b4fe" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'umb-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#2e1065" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#9333ea" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#2e1065" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#9333ea" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'umb-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#180833" stroke="#f3e8ff" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'umb-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#180833" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#7e22ce" stroke="#f3e8ff" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#180833" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a855f7" />
            </svg>
          ))}
        </>
      )}

      {/* ================= SYLPHORA GLADE FRAMES (L1-L6) ================= */}
      {shape === 'sylph-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0f766e] border-[#5eead4]`} />
          ))}
        </>
      )}
      {shape === 'sylph-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#115e59" stroke="#5eead4" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'sylph-l3-antler' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0d9488" stroke="#ccfbf1" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'sylph-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0f766e" stroke="#ccfbf1" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#2dd4bf" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0f766e" stroke="#ccfbf1" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#2dd4bf" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'sylph-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#042f2e" stroke="#f0fdfa" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'sylph-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#042f2e" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#14b8a6" stroke="#f0fdfa" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#042f2e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#5eead4" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VORGRIM NECROPOLIS FRAMES (L1-L6) ================= */}
      {shape === 'vorg-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#15803d] border-[#4ade80]`} />
          ))}
        </>
      )}
      {shape === 'vorg-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#166534" stroke="#4ade80" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vorg-l3-scythe' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#14532d" stroke="#86efac" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'vorg-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#14532d" stroke="#bbf7d0" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#22c55e" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#14532d" stroke="#bbf7d0" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#22c55e" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vorg-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#052e16" stroke="#dcfce7" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'vorg-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#16a34a" stroke="#dcfce7" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#4ade80" />
            </svg>
          ))}
        </>
      )}

      {/* ================= ASTRALON STARFORGE FRAMES (L1-L6) ================= */}
      {shape === 'astr-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#1d4ed8] border-[#60a5fa]`} />
          ))}
        </>
      )}
      {shape === 'astr-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'astr-l3-orrery' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'astr-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1e3a8a" stroke="#bfdbfe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#3b82f6" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1e3a8a" stroke="#bfdbfe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#3b82f6" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'astr-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#0f172a" stroke="#dbeafe" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'astr-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#2563eb" stroke="#dbeafe" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#60a5fa" />
            </svg>
          ))}
        </>
      )}

      {/* ================= MALAKOR CALDERA FRAMES (L1-L6) ================= */}
      {shape === 'mala-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#b91c1c] border-[#f87171]`} />
          ))}
        </>
      )}
      {shape === 'mala-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#991b1b" stroke="#f87171" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'mala-l3-horns' && (
        <>
          <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
            <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="1.2" />
          </svg>
        </>
      )}
      {shape === 'mala-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#7f1d1d" stroke="#fecaca" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#ef4444" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#7f1d1d" stroke="#fecaca" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#ef4444" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'mala-l5-aegis' && (
        <>
          <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
            <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#450a0a" stroke="#fee2e2" strokeWidth="1.4" />
          </svg>
        </>
      )}
      {shape === 'mala-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#450a0a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#dc2626" stroke="#fee2e2" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#450a0a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f87171" />
            </svg>
          ))}
        </>
      )}

      {/* ================= NYXARIS UMBRA FRAMES (L1-L6) ================= */}
      {shape === 'nyx-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#9333ea] border-[#d8b4fe]`} />
          ))}
        </>
      )}
      {shape === 'nyx-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#581c87" stroke="#c084fc" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'nyx-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#4c1d95" stroke="#d8b4fe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'nyx-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#a855f7" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#a855f7" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'nyx-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#2e1065" stroke="#f3e8ff" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'nyx-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#9333ea" stroke="#f3e8ff" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#c084fc" />
            </svg>
          ))}
        </>
      )}

      {/* ================= THORNGUARD GROVE FRAMES (L1-L6) ================= */}
      {shape === 'thorn-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#059669] border-[#6ee7b7]`} />
          ))}
        </>
      )}
      {shape === 'thorn-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#065f46" stroke="#34d399" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'thorn-l3-antlers' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#064e3b" stroke="#a7f3d0" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'thorn-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#065f46" stroke="#d1fae5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#10b981" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#065f46" stroke="#d1fae5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#10b981" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'thorn-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#022c22" stroke="#ecfdf5" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'thorn-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#059669" stroke="#ecfdf5" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#34d399" />
            </svg>
          ))}
        </>
      )}

      {/* ================= KRYOVEX CITADEL FRAMES (L1-L6) ================= */}
      {shape === 'kryo-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0891b2] border-[#67e8f9]`} />
          ))}
        </>
      )}
      {shape === 'kryo-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#155e75" stroke="#22d3ee" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'kryo-l3-spires' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#164e63" stroke="#a5f3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'kryo-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#155e75" stroke="#cffafe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#06b6d4" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#155e75" stroke="#cffafe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#06b6d4" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'kryo-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#083344" stroke="#ecfeff" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'kryo-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#083344" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0891b2" stroke="#ecfeff" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#083344" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#22d3ee" />
            </svg>
          ))}
        </>
      )}

      {/* ================= AURELIUS SANCTUM FRAMES (L1-L6) ================= */}
      {shape === 'aure-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ca8a04] border-[#fde047]`} />
          ))}
        </>
      )}
      {shape === 'aure-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#a16207" stroke="#facc15" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'aure-l3-crest' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#854d0e" stroke="#fde047" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'aure-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#a16207" stroke="#fef08a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#eab308" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#a16207" stroke="#fef08a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#eab308" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'aure-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#422006" stroke="#fef9c3" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'aure-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#422006" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ca8a04" stroke="#fef9c3" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#422006" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VOLTCALIBER FOUNDRY FRAMES (L1-L6) ================= */}
      {shape === 'vcal-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#2563eb] border-[#93c5fd]`} />
          ))}
        </>
      )}
      {shape === 'vcal-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vcal-l3-coils' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vcal-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f43f5e" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f43f5e" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vcal-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#0f172a" stroke="#dbeafe" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vcal-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#2563eb" stroke="#f43f5e" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f43f5e" />
            </svg>
          ))}
        </>
      )}

      {/* ================= VEILWING SHROUD FRAMES (L1-L6) ================= */}
      {shape === 'vwng-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#7e22ce] border-[#d8b4fe]`} />
          ))}
        </>
      )}
      {shape === 'vwng-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#581c87" stroke="#c084fc" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vwng-l3-crescents' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#3b0764" stroke="#e9d5ff" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vwng-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#6b21a8" stroke="#f3e8ff" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#22d3ee" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#6b21a8" stroke="#f3e8ff" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#22d3ee" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vwng-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#2e1065" stroke="#a5f3fc" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vwng-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#7e22ce" stroke="#22d3ee" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#22d3ee" />
            </svg>
          ))}
        </>
      )}

      {/* ================= CINDERMAW FURNACE FRAMES (L1-L6) ================= */}
      {shape === 'cind-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ea580c] border-[#fdba74]`} />
          ))}
        </>
      )}
      {shape === 'cind-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#9a3412" stroke="#fb923c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'cind-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#7c2d12" stroke="#fed7aa" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'cind-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#c2410c" stroke="#ffedd5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#dc2626" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#c2410c" stroke="#ffedd5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#dc2626" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'cind-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#450a0a" stroke="#fed7aa" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'cind-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#450a0a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ea580c" stroke="#4ade80" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#450a0a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f97316" />
            </svg>
          ))}
        </>
      )}

      {/* ================= BASALTION MONOLITH FRAMES (L1-L6) ================= */}
      {shape === 'bslt-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#d97706] border-[#fde68a]`} />
          ))}
        </>
      )}
      {shape === 'bslt-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#92400e" stroke="#fbbf24" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'bslt-l3-crags' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#78350f" stroke="#fde68a" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'bslt-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#b45309" stroke="#fef3c7" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#b45309" stroke="#fef3c7" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f59e0b" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'bslt-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#451a03" stroke="#fef3c7" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'bslt-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#451a03" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#d97706" stroke="#f97316" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#451a03" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f59e0b" />
            </svg>
          ))}
        </>
      )}

      {/* ================= SOLARION AEGIS FRAMES (L1-L6) ================= */}
      {shape === 'slrn-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#eab308] border-[#fef08a]`} />
          ))}
        </>
      )}
      {shape === 'slrn-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#a16207" stroke="#facc15" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'slrn-l3-halos' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#854d0e" stroke="#fef9c3" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'slrn-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#ca8a04" stroke="#fefce8" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#38bdf8" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#ca8a04" stroke="#fefce8" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#38bdf8" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'slrn-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#713f12" stroke="#bae6fd" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'slrn-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#713f12" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#eab308" stroke="#38bdf8" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#713f12" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= PLAGUEBORN VIAL FRAMES (L1-L6) ================= */}
      {shape === 'plag-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#16a34a] border-[#86efac]`} />
          ))}
        </>
      )}
      {shape === 'plag-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#166534" stroke="#4ade80" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'plag-l3-horns' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#14532d" stroke="#bbf7d0" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'plag-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#15803d" stroke="#dcfce7" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#a3e635" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#15803d" stroke="#dcfce7" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#a3e635" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'plag-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#052e16" stroke="#d9f99d" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'plag-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#16a34a" stroke="#a3e635" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a3e635" />
            </svg>
          ))}
        </>
      )}

      {/* ================= RIFTWARDEN CHRONOS FRAMES (L1-L6) ================= */}
      {shape === 'rftw-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0284c7] border-[#7dd3fc]`} />
          ))}
        </>
      )}
      {shape === 'rftw-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'rftw-l3-spires' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'rftw-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1e293b" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#38bdf8" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1e293b" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#38bdf8" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'rftw-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'rftw-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1e1b4b" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0284c7" stroke="#c084fc" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#c084fc" />
            </svg>
          ))}
        </>
      )}

      {/* ================= GLACIERMAW PERMAFROST FRAMES (L1-L6) ================= */}
      {shape === 'glac-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#06b6d4] border-[#a5f3fc]`} />
          ))}
        </>
      )}
      {shape === 'glac-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#155e75" stroke="#22d3ee" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'glac-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#083344" stroke="#cffafe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'glac-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0e7490" stroke="#e0f2fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#67e8f9" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0e7490" stroke="#e0f2fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#67e8f9" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'glac-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#082f49" stroke="#f59e0b" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'glac-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#082f49" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0891b2" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#082f49" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}

      {/* ================= MORGATHA GRAVE BINDER FRAMES (L1-L6) ================= */}
      {shape === 'morg-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#7e22ce] border-[#e9d5ff]`} />
          ))}
        </>
      )}
      {shape === 'morg-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'morg-l3-bones' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e1065" stroke="#c084fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'morg-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#4ade80" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#4ade80" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'morg-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#052e16" stroke="#4ade80" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'morg-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#7e22ce" stroke="#4ade80" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#170529" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#4ade80" />
            </svg>
          ))}
        </>
      )}

      {/* ================= KENJIRA THUNDER BLADE FRAMES (L1-L6) ================= */}
      {shape === 'kenj-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0284c7] border-[#bae6fd]`} />
          ))}
        </>
      )}
      {shape === 'kenj-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0c2a4d" stroke="#38bdf8" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'kenj-l3-guard' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#082f49" stroke="#7dd3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'kenj-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0c2a4d" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0c2a4d" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'kenj-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#164e63" stroke="#e0f2fe" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'kenj-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#082f49" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0284c7" stroke="#facc15" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#04101f" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}

      {/* ================= THALASSOR FRAMES (L1-L6) ================= */}
      {shape === 'thal-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#14b8a6] border-[#5eead4]`} />
          ))}
        </>
      )}
      {shape === 'thal-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#134e4a" stroke="#14b8a6" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'thal-l3-tentacles' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#04211f" stroke="#5eead4" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'thal-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#134e4a" stroke="#5eead4" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#2dd4bf" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#134e4a" stroke="#5eead4" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#2dd4bf" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'thal-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#065f46" stroke="#2dd4bf" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'thal-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#04211f" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#14b8a6" stroke="#2dd4bf" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#04211f" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#2dd4bf" />
            </svg>
          ))}
        </>
      )}
      {/* ================= VESPERION FRAMES (L1-L6) ================= */}
      {shape === 'vesp-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#e11d48] border-[#fda4af]`} />
          ))}
        </>
      )}
      {shape === 'vesp-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#881337" stroke="#e11d48" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vesp-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2a060d" stroke="#fda4af" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vesp-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#881337" stroke="#fda4af" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fb7185" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#881337" stroke="#fda4af" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fb7185" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vesp-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#881337" stroke="#fb7185" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vesp-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2a060d" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#e11d48" stroke="#fb7185" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2a060d" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fb7185" />
            </svg>
          ))}
        </>
      )}
      {/* ================= KAIROZEN FRAMES (L1-L6) ================= */}
      {shape === 'kair-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#f59e0b] border-[#fcd34d]`} />
          ))}
        </>
      )}
      {shape === 'kair-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#92400e" stroke="#f59e0b" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'kair-l3-fists' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2b1503" stroke="#fcd34d" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'kair-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#92400e" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#92400e" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'kair-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#b45309" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'kair-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}
      {/* ================= URSARION FRAMES (L1-L6) ================= */}
      {shape === 'ursa-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#16a34a] border-[#86efac]`} />
          ))}
        </>
      )}
      {shape === 'ursa-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#14532d" stroke="#16a34a" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'ursa-l3-claws' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#052e16" stroke="#86efac" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'ursa-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#14532d" stroke="#86efac" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#14532d" stroke="#86efac" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f59e0b" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'ursa-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#166534" stroke="#f59e0b" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'ursa-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#16a34a" stroke="#f59e0b" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f59e0b" />
            </svg>
          ))}
        </>
      )}
      {/* ================= RAVENNA FRAMES (L1-L6) ================= */}
      {shape === 'rave-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#06b6d4] border-[#a5f3fc]`} />
          ))}
        </>
      )}
      {shape === 'rave-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#164e63" stroke="#06b6d4" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'rave-l3-cutlasses' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#04202b" stroke="#a5f3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'rave-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#164e63" stroke="#a5f3fc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#164e63" stroke="#a5f3fc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'rave-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#155e75" stroke="#facc15" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'rave-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#04202b" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#06b6d4" stroke="#facc15" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#04202b" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {/* ================= LUMINARA FRAMES (L1-L6) ================= */}
      {shape === 'lumi-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#eab308] border-[#fde68a]`} />
          ))}
        </>
      )}
      {shape === 'lumi-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#854d0e" stroke="#eab308" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'lumi-l3-lanterns' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e1904" stroke="#fde68a" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'lumi-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#854d0e" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fef08a" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#854d0e" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fef08a" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'lumi-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#a16207" stroke="#fef08a" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'lumi-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1904" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#eab308" stroke="#fef08a" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e1904" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fef08a" />
            </svg>
          ))}
        </>
      )}
      {/* ================= VANTA FRAMES (L1-L6) ================= */}
      {shape === 'vant-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#f97316] border-[#fdba74]`} />
          ))}
        </>
      )}
      {shape === 'vant-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#9a3412" stroke="#f97316" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vant-l3-bolts' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2c0d04" stroke="#fdba74" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vant-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#9a3412" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#9a3412" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vant-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#c2410c" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vant-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2c0d04" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#f97316" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2c0d04" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}
      {/* ================= CHELONAR FRAMES (L1-L6) ================= */}
      {shape === 'chel-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0284c7] border-[#7dd3fc]`} />
          ))}
        </>
      )}
      {shape === 'chel-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0c4a6e" stroke="#0284c7" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'chel-l3-shell' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#041e2e" stroke="#7dd3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'chel-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#4ade80" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#4ade80" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'chel-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#14532d" stroke="#4ade80" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'chel-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#041e2e" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0284c7" stroke="#4ade80" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#041e2e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#4ade80" />
            </svg>
          ))}
        </>
      )}

      {/* ================= KITSARA FRAMES (L1-L6) ================= */}
      {shape === 'kits-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#8b5cf6] border-[#c4b5fd]`} />
          ))}
        </>
      )}
      {shape === 'kits-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#5b21b6" stroke="#8b5cf6" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'kits-l3-tails' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1e1033" stroke="#c4b5fd" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'kits-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fde047" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fde047" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'kits-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#7c3aed" stroke="#fde047" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'kits-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1e1033" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#8b5cf6" stroke="#fde047" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1e1033" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fde047" />
            </svg>
          ))}
        </>
      )}
      {/* ================= ARACHNEA FRAMES (L1-L6) ================= */}
      {shape === 'arac-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#a855f7] border-[#d8b4fe]`} />
          ))}
        </>
      )}
      {shape === 'arac-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#581c87" stroke="#a855f7" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'arac-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#17052b" stroke="#d8b4fe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'arac-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#84cc16" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#84cc16" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'arac-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#4c1d95" stroke="#84cc16" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'arac-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#17052b" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#a855f7" stroke="#84cc16" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#17052b" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#84cc16" />
            </svg>
          ))}
        </>
      )}
      {/* ================= CELESTARA FRAMES (L1-L6) ================= */}
      {shape === 'cele-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#fbbf24] border-[#fde68a]`} />
          ))}
        </>
      )}
      {shape === 'cele-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#b45309" stroke="#fbbf24" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'cele-l3-horn' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2b1503" stroke="#fde68a" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'cele-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#b45309" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#7dd3fc" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#b45309" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#7dd3fc" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'cele-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#0ea5e9" stroke="#7dd3fc" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'cele-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#fbbf24" stroke="#7dd3fc" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#7dd3fc" />
            </svg>
          ))}
        </>
      )}
      {/* ================= HALVOR FRAMES (L1-L6) ================= */}
      {shape === 'halv-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ea580c] border-[#bae6fd]`} />
          ))}
        </>
      )}
      {shape === 'halv-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#7c2d12" stroke="#ea580c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'halv-l3-axes' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#220a03" stroke="#bae6fd" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'halv-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#7c2d12" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#38bdf8" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#7c2d12" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#38bdf8" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'halv-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#9a3412" stroke="#38bdf8" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'halv-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#220a03" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ea580c" stroke="#38bdf8" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#220a03" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}
      {/* ================= SEKHARA FRAMES (L1-L6) ================= */}
      {shape === 'sekh-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#d97706] border-[#fcd34d]`} />
          ))}
        </>
      )}
      {shape === 'sekh-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#92400e" stroke="#d97706" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'sekh-l3-disk' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e1904" stroke="#fcd34d" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'sekh-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#92400e" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#2dd4bf" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#92400e" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#2dd4bf" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'sekh-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#b45309" stroke="#2dd4bf" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'sekh-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1904" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#d97706" stroke="#2dd4bf" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e1904" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#2dd4bf" />
            </svg>
          ))}
        </>
      )}
      {/* ================= MYCELIA FRAMES (L1-L6) ================= */}
      {shape === 'myce-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#d946ef] border-[#f0abfc]`} />
          ))}
        </>
      )}
      {shape === 'myce-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#86198f" stroke="#d946ef" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'myce-l3-cap' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2a0a2e" stroke="#f0abfc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'myce-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#86198f" stroke="#f0abfc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#a3e635" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#86198f" stroke="#f0abfc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#a3e635" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'myce-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#86198f" stroke="#a3e635" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'myce-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2a0a2e" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#d946ef" stroke="#a3e635" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2a0a2e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a3e635" />
            </svg>
          ))}
        </>
      )}
      {/* ================= NEPHARA FRAMES (L1-L6) ================= */}
      {shape === 'neph-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#6366f1] border-[#a5b4fc]`} />
          ))}
        </>
      )}
      {shape === 'neph-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#3730a3" stroke="#6366f1" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'neph-l3-fin' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0d0b2e" stroke="#a5b4fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'neph-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#3730a3" stroke="#a5b4fc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f9a8d4" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#3730a3" stroke="#a5b4fc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f9a8d4" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'neph-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#4338ca" stroke="#f9a8d4" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'neph-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0d0b2e" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#6366f1" stroke="#f9a8d4" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0d0b2e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f9a8d4" />
            </svg>
          ))}
        </>
      )}
      {/* ================= GOROKAN FRAMES (L1-L6) ================= */}
      {shape === 'goro-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#dc2626] border-[#fca5a5]`} />
          ))}
        </>
      )}
      {shape === 'goro-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#991b1b" stroke="#dc2626" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'goro-l3-club' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2a0505" stroke="#fca5a5" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'goro-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f59e0b" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'goro-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'goro-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2a0505" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2a0505" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f59e0b" />
            </svg>
          ))}
        </>
      )}

      {/* ================= NERION FRAMES (L1-L6) ================= */}
      {shape === 'neri-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#0ea5e9] border-[#7dd3fc]`} />
          ))}
        </>
      )}
      {shape === 'neri-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#075985" stroke="#0ea5e9" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'neri-l3-trident' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#041e33" stroke="#7dd3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'neri-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#075985" stroke="#7dd3fc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#075985" stroke="#7dd3fc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'neri-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#0369a1" stroke="#facc15" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'neri-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#041e33" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#0ea5e9" stroke="#facc15" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#041e33" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {/* ================= VALSEIRA FRAMES (L1-L6) ================= */}
      {shape === 'vals-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#f472b6] border-[#fbcfe8]`} />
          ))}
        </>
      )}
      {shape === 'vals-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#be185d" stroke="#f472b6" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vals-l3-gears' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#33061c" stroke="#fbcfe8" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vals-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#be185d" stroke="#fbcfe8" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#be185d" stroke="#fbcfe8" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vals-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#9d174d" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vals-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#33061c" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#f472b6" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#33061c" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}
      {/* ================= UROS FRAMES (L1-L6) ================= */}
      {shape === 'uros-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#65a30d] border-[#bef264]`} />
          ))}
        </>
      )}
      {shape === 'uros-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#3f6212" stroke="#65a30d" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'uros-l3-coils' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1a2e05" stroke="#bef264" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'uros-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#3f6212" stroke="#bef264" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f97316" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#3f6212" stroke="#bef264" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f97316" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'uros-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#4d7c0f" stroke="#f97316" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'uros-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1a2e05" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#65a30d" stroke="#f97316" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1a2e05" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f97316" />
            </svg>
          ))}
        </>
      )}
      {/* ================= SOMNIA FRAMES (L1-L6) ================= */}
      {shape === 'somn-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#818cf8] border-[#c7d2fe]`} />
          ))}
        </>
      )}
      {shape === 'somn-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#4338ca" stroke="#818cf8" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'somn-l3-net' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#141036" stroke="#c7d2fe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'somn-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#4338ca" stroke="#c7d2fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fde68a" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#4338ca" stroke="#c7d2fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fde68a" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'somn-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#3730a3" stroke="#fde68a" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'somn-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#141036" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#818cf8" stroke="#fde68a" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#141036" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fde68a" />
            </svg>
          ))}
        </>
      )}
      {/* ================= ANTLERJACK FRAMES (L1-L6) ================= */}
      {shape === 'antl-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#c2410c] border-[#fdba74]`} />
          ))}
        </>
      )}
      {shape === 'antl-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#7c2d12" stroke="#c2410c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'antl-l3-antlers' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#220a03" stroke="#fdba74" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'antl-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#7c2d12" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#5eead4" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#7c2d12" stroke="#fdba74" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#5eead4" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'antl-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#9a3412" stroke="#5eead4" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'antl-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#220a03" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#c2410c" stroke="#5eead4" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#220a03" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#5eead4" />
            </svg>
          ))}
        </>
      )}
      {/* ================= KARKINOS FRAMES (L1-L6) ================= */}
      {shape === 'kark-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#22d3ee] border-[#a5f3fc]`} />
          ))}
        </>
      )}
      {shape === 'kark-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#155e75" stroke="#22d3ee" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'kark-l3-claws' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#04252e" stroke="#a5f3fc" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'kark-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#155e75" stroke="#a5f3fc" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#155e75" stroke="#a5f3fc" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'kark-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#0e7490" stroke="#facc15" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'kark-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#04252e" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#22d3ee" stroke="#facc15" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#04252e" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {/* ================= LILITHRA FRAMES (L1-L6) ================= */}
      {shape === 'lili-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#db2777] border-[#f9a8d4]`} />
          ))}
        </>
      )}
      {shape === 'lili-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#9d174d" stroke="#db2777" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'lili-l3-hex' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e0714" stroke="#f9a8d4" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'lili-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#9d174d" stroke="#f9a8d4" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fb923c" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#9d174d" stroke="#f9a8d4" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fb923c" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'lili-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#831843" stroke="#fb923c" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'lili-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e0714" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#db2777" stroke="#fb923c" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e0714" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fb923c" />
            </svg>
          ))}
        </>
      )}
      {/* ================= VEXHOLD FRAMES (L1-L6) ================= */}
      {shape === 'vexh-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#64748b] border-[#cbd5e1]`} />
          ))}
        </>
      )}
      {shape === 'vexh-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#334155" stroke="#64748b" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vexh-l3-helm' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vexh-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#a855f7" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#334155" stroke="#cbd5e1" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#a855f7" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vexh-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#475569" stroke="#a855f7" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vexh-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#64748b" stroke="#a855f7" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a855f7" />
            </svg>
          ))}
        </>
      )}
      {/* ================= ZAFIRA FRAMES (L1-L6) ================= */}
      {shape === 'zafi-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#fb7185] border-[#fecdd3]`} />
          ))}
        </>
      )}
      {shape === 'zafi-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#be123c" stroke="#fb7185" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'zafi-l3-smoke' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2a060f" stroke="#fecdd3" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'zafi-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#be123c" stroke="#fecdd3" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#2dd4bf" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#be123c" stroke="#fecdd3" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#2dd4bf" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'zafi-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#881337" stroke="#2dd4bf" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'zafi-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2a060f" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#fb7185" stroke="#2dd4bf" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2a060f" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#2dd4bf" />
            </svg>
          ))}
        </>
      )}
      {/* ================= ELKARION FRAMES (L1-L6) ================= */}
      {shape === 'elka-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#16a34a] border-[#bbf7d0]`} />
          ))}
        </>
      )}
      {shape === 'elka-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#14532d" stroke="#16a34a" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'elka-l3-antlers' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#052e16" stroke="#bbf7d0" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'elka-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#14532d" stroke="#bbf7d0" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#14532d" stroke="#bbf7d0" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'elka-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#166534" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'elka-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#16a34a" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#052e16" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}

      {/* ================= BRISTLEBACK FRAMES (L1-L6) ================= */}
      {shape === 'bris-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#a16207] border-[#fde68a]`} />
          ))}
        </>
      )}
      {shape === 'bris-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#713f12" stroke="#a16207" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'bris-l3-tusks' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#241203" stroke="#fde68a" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'bris-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#713f12" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f97316" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#713f12" stroke="#fde68a" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f97316" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'bris-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#854d0e" stroke="#f97316" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'bris-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#241203" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#a16207" stroke="#f97316" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#241203" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f97316" />
            </svg>
          ))}
        </>
      )}
      {/* ================= NOCTUA FRAMES (L1-L6) ================= */}
      {shape === 'noct-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#93c5fd] border-[#dbeafe]`} />
          ))}
        </>
      )}
      {shape === 'noct-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'noct-l3-moon' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0b1e3a" stroke="#dbeafe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'noct-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#1d4ed8" stroke="#dbeafe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fde68a" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#1d4ed8" stroke="#dbeafe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fde68a" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'noct-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#2563eb" stroke="#fde68a" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'noct-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0b1e3a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#93c5fd" stroke="#fde68a" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0b1e3a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fde68a" />
            </svg>
          ))}
        </>
      )}
      {/* ================= LOKOMAR FRAMES (L1-L6) ================= */}
      {shape === 'loko-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#78716c] border-[#d6d3d1]`} />
          ))}
        </>
      )}
      {shape === 'loko-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#44403c" stroke="#78716c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'loko-l3-boiler' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1c1917" stroke="#d6d3d1" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'loko-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#44403c" stroke="#d6d3d1" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fb923c" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#44403c" stroke="#d6d3d1" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fb923c" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'loko-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#57534e" stroke="#fb923c" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'loko-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1c1917" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#78716c" stroke="#fb923c" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1c1917" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fb923c" />
            </svg>
          ))}
        </>
      )}
      {/* ================= AERISSA FRAMES (L1-L6) ================= */}
      {shape === 'aeri-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#2dd4bf] border-[#99f6e4]`} />
          ))}
        </>
      )}
      {shape === 'aeri-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0f766e" stroke="#2dd4bf" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'aeri-l3-talons' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#04211f" stroke="#99f6e4" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'aeri-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0f766e" stroke="#99f6e4" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#facc15" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0f766e" stroke="#99f6e4" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#facc15" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'aeri-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#115e59" stroke="#facc15" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'aeri-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#04211f" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#2dd4bf" stroke="#facc15" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#04211f" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#facc15" />
            </svg>
          ))}
        </>
      )}
      {/* ================= PETRISS FRAMES (L1-L6) ================= */}
      {shape === 'petr-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#a8a29e] border-[#e7e5e4]`} />
          ))}
        </>
      )}
      {shape === 'petr-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#57534e" stroke="#a8a29e" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'petr-l3-gaze' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1c1917" stroke="#e7e5e4" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'petr-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#57534e" stroke="#e7e5e4" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#34d399" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#57534e" stroke="#e7e5e4" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#34d399" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'petr-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#44403c" stroke="#34d399" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'petr-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1c1917" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#a8a29e" stroke="#34d399" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1c1917" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#34d399" />
            </svg>
          ))}
        </>
      )}
      {/* ================= MEDUSARA FRAMES (L1-L6) ================= */}
      {shape === 'medu-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#10b981] border-[#6ee7b7]`} />
          ))}
        </>
      )}
      {shape === 'medu-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#065f46" stroke="#10b981" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'medu-l3-serpents' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#022c22" stroke="#6ee7b7" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'medu-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#a3e635" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#a3e635" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'medu-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#047857" stroke="#a3e635" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'medu-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#10b981" stroke="#a3e635" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#a3e635" />
            </svg>
          ))}
        </>
      )}
      {/* ================= KHIMARA FRAMES (L1-L6) ================= */}
      {shape === 'khim-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#ef4444] border-[#fca5a5]`} />
          ))}
        </>
      )}
      {shape === 'khim-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#991b1b" stroke="#ef4444" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'khim-l3-triad' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2a0505" stroke="#fca5a5" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'khim-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f59e0b" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f59e0b" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'khim-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'khim-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2a0505" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#ef4444" stroke="#f59e0b" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2a0505" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f59e0b" />
            </svg>
          ))}
        </>
      )}
      {/* ================= ALARION FRAMES (L1-L6) ================= */}
      {shape === 'alar-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#38bdf8] border-[#bae6fd]`} />
          ))}
        </>
      )}
      {shape === 'alar-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'alar-l3-mane' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#082f49" stroke="#bae6fd" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'alar-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#0369a1" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fde68a" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#0369a1" stroke="#bae6fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fde68a" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'alar-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#075985" stroke="#fde68a" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'alar-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#082f49" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#38bdf8" stroke="#fde68a" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#082f49" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fde68a" />
            </svg>
          ))}
        </>
      )}
      {/* ================= VEKTIS FRAMES (L1-L6) ================= */}
      {shape === 'vekt-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#e879f9] border-[#f5d0fe]`} />
          ))}
        </>
      )}
      {shape === 'vekt-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#a21caf" stroke="#e879f9" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'vekt-l3-blades' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2e1065" stroke="#f5d0fe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'vekt-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#a21caf" stroke="#f5d0fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#22d3ee" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#a21caf" stroke="#f5d0fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#22d3ee" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'vekt-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#86198f" stroke="#22d3ee" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'vekt-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#e879f9" stroke="#22d3ee" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2e1065" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#22d3ee" />
            </svg>
          ))}
        </>
      )}
      {/* ================= PRISMAL FRAMES (L1-L6) ================= */}
      {shape === 'pris-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#e2e8f0] border-[#ffffff]`} />
          ))}
        </>
      )}
      {shape === 'pris-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'pris-l3-prism' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#0f172a" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'pris-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#64748b" stroke="#ffffff" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f472b6" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#64748b" stroke="#ffffff" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f472b6" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'pris-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#475569" stroke="#f472b6" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'pris-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#e2e8f0" stroke="#f472b6" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#0f172a" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f472b6" />
            </svg>
          ))}
        </>
      )}
      {/* ================= NIX FRAMES (L1-L6) ================= */}
      {shape === 'nix-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#7c3aed] border-[#c4b5fd]`} />
          ))}
        </>
      )}
      {shape === 'nix-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#5b21b6" stroke="#7c3aed" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'nix-l3-fangs' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#1e1033" stroke="#c4b5fd" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'nix-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#f472b6" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#f472b6" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'nix-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#4c1d95" stroke="#f472b6" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'nix-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#1e1033" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#7c3aed" stroke="#f472b6" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#1e1033" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#f472b6" />
            </svg>
          ))}
        </>
      )}
      {/* ================= BORIN FRAMES (L1-L6) ================= */}
      {shape === 'bori-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#b45309] border-[#fcd34d]`} />
          ))}
        </>
      )}
      {shape === 'bori-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#78350f" stroke="#b45309" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'bori-l3-anvil' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2b1503" stroke="#fcd34d" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'bori-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#78350f" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#38bdf8" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#78350f" stroke="#fcd34d" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#38bdf8" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'bori-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#92400e" stroke="#38bdf8" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'bori-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#b45309" stroke="#38bdf8" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2b1503" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#38bdf8" />
            </svg>
          ))}
        </>
      )}
      {/* ================= AELIANA FRAMES (L1-L6) ================= */}
      {shape === 'aeli-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#059669] border-[#a7f3d0]`} />
          ))}
        </>
      )}
      {shape === 'aeli-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#065f46" stroke="#059669" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'aeli-l3-thorns' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#022c22" stroke="#a7f3d0" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'aeli-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#065f46" stroke="#a7f3d0" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fbbf24" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#065f46" stroke="#a7f3d0" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fbbf24" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'aeli-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#047857" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'aeli-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#059669" stroke="#fbbf24" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#022c22" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fbbf24" />
            </svg>
          ))}
        </>
      )}
      {/* ================= MALACHAR FRAMES (L1-L6) ================= */}
      {shape === 'malc-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#9333ea] border-[#d8b4fe]`} />
          ))}
        </>
      )}
      {shape === 'malc-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#581c87" stroke="#9333ea" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'malc-l3-hex' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#17052b" stroke="#d8b4fe" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'malc-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#ef4444" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#ef4444" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'malc-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#6b21a8" stroke="#ef4444" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'malc-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#17052b" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#9333ea" stroke="#ef4444" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#17052b" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#ef4444" />
            </svg>
          ))}
        </>
      )}
      {/* ================= IGNISSA FRAMES (L1-L6) ================= */}
      {shape === 'igni-l1-plate' && (
        <>
          {['top-[-2px] left-[-2px]', 'top-[-2px] right-[-2px]', 'bottom-[-2px] left-[-2px]', 'bottom-[-2px] right-[-2px]'].map((pos, idx) => (
            <div key={idx} className={`absolute ${pos} w-2.5 h-2.5 rounded-full border bg-[#fb923c] border-[#ffedd5]`} />
          ))}
        </>
      )}
      {shape === 'igni-l2-bevel' && (
        <>
          {['top-[-3px] left-[-3px]', 'top-[-3px] right-[-3px] scale-x-[-1]', 'bottom-[-3px] left-[-3px] scale-y-[-1]', 'bottom-[-3px] right-[-3px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 24 24" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,18 2,6 6,2 18,2 10,10" fill="#c2410c" stroke="#fb923c" strokeWidth="1.2" />
            </svg>
          ))}
        </>
      )}
      {shape === 'igni-l3-magma' && (
        <svg viewBox="0 0 80 18" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[7px]' : '-top-[9px]'} ${crestW}`}>
          <polygon points="4,16 18,6 40,1 62,6 76,16 40,9" fill="#2c0d04" stroke="#ffedd5" strokeWidth="1.2" />
        </svg>
      )}
      {shape === 'igni-l4-wings' && (
        <>
          {!hideSideMedallions && (
            <>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-left-[9px]' : '-left-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="19,4 11,14 2,24 11,34 19,44 15,24" fill="#c2410c" stroke="#ffedd5" strokeWidth="1.3" />
                <polygon points="14,16 7,24 14,32 17,24" fill="#fde047" />
              </svg>
              <svg viewBox="0 0 24 48" className={`absolute ${compact ? '-right-[9px]' : '-right-[12px]'} top-1/2 -translate-y-1/2 ${sideW}`}>
                <polygon points="5,4 13,14 22,24 13,34 5,44 9,24" fill="#c2410c" stroke="#ffedd5" strokeWidth="1.3" />
                <polygon points="10,16 17,24 10,32 7,24" fill="#fde047" />
              </svg>
            </>
          )}
        </>
      )}
      {shape === 'igni-l5-aegis' && (
        <svg viewBox="0 0 100 24" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[9px]' : '-top-[11px]'} ${crestW}`}>
          <polygon points="6,21 24,6 38,11 50,1 62,11 76,6 94,21 66,17 50,10 34,17" fill="#ea580c" stroke="#fde047" strokeWidth="1.4" />
        </svg>
      )}
      {shape === 'igni-l6-apex' && (
        <>
          <svg viewBox="0 0 108 26" className={`absolute left-1/2 -translate-x-1/2 ${compact ? '-top-[10px]' : '-top-[14px]'} ${crestW}`}>
            <polygon points="2,24 18,12 31,16 40,5 54,1 68,5 77,16 90,12 106,24 72,20 54,11 36,20" fill="#2c0d04" stroke="#ffffff" strokeWidth="1.4" />
            <polygon points="54,3 61,13 54,22 47,13" fill="#fb923c" stroke="#fde047" strokeWidth="1.2" />
          </svg>
          {['top-[-7px] left-[-7px]', 'top-[-7px] right-[-7px] scale-x-[-1]', 'bottom-[-7px] left-[-7px] scale-y-[-1]', 'bottom-[-7px] right-[-7px] scale-[-1]'].map((pos, idx) => (
            <svg key={idx} viewBox="0 0 40 40" className={`absolute ${pos} ${cornerSize}`}>
              <polygon points="2,30 7,16 1,1 16,7 30,2 20,11 12,12 11,20" fill="#2c0d04" stroke="#ffffff" strokeWidth="1.4" />
              <polygon points="4,4 14,8 8,14" fill="#fde047" />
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
      {frameId === 'terra-l1-slate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 bg-[#fcd34d]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 bg-[#fcd34d]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 bg-[#fcd34d]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 bg-[#fcd34d]" />
        </>
      )}
      {frameId === 'terra-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#fcd34d] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#fcd34d] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#f59e0b] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#f59e0b] -rotate-45" />
        </>
      )}
      {frameId === 'terra-l3-runic' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#f59e0b] border border-[#fef08a]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fcd34d]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fcd34d]" />
        </>
      )}
      {frameId === 'terra-l4-crag-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fde68a] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fde68a] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#f59e0b] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#f59e0b] rotate-45" />
        </>
      )}
      {frameId === 'terra-l5-titan-bastion' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#f59e0b] border border-[#fffbeb]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#f97316]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fde68a]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fde68a]" />
        </>
      )}
      {frameId === 'terra-l6-obsidian-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#f97316] border border-[#fffbeb]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fbbf24]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#fbbf24] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#fbbf24] rotate-45" />
        </>
      )}
      {frameId === 'blight-l1-scale' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#4ade80]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#4ade80]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#4ade80]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#4ade80]" />
        </>
      )}
      {frameId === 'blight-l2-fang' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#86efac] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#86efac] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#22c55e] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#22c55e] -rotate-45" />
        </>
      )}
      {frameId === 'blight-l3-barbed' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#22c55e] border border-[#dcfce7]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#4ade80]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#4ade80]" />
        </>
      )}
      {frameId === 'blight-l4-viper-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#86efac] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#86efac] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#22c55e] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#22c55e] rotate-45" />
        </>
      )}
      {frameId === 'blight-l5-plague-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#4ade80] border border-[#ecfdf5]" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#22c55e]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bbf7d0]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bbf7d0]" />
        </>
      )}
      {frameId === 'blight-l6-hydra-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#22c55e] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#4ade80]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#4ade80] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#4ade80] rotate-45" />
        </>
      )}
      {frameId === 'dawn-l1-ivory' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
        </>
      )}
      {frameId === 'dawn-l2-gilded' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#fef08a] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#fef08a] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#facc15] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#facc15] -rotate-45" />
        </>
      )}
      {frameId === 'dawn-l3-sanctum' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#facc15] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fde047]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fde047]" />
        </>
      )}
      {frameId === 'dawn-l4-seraph-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fef08a] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fef08a] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#facc15] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#facc15] rotate-45" />
        </>
      )}
      {frameId === 'dawn-l5-temple-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#facc15] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#fef08a]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef9c3]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef9c3]" />
        </>
      )}
      {frameId === 'dawn-l6-celestial-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#facc15] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fef08a]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#fef08a] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#fef08a] rotate-45" />
        </>
      )}
      {frameId === 'dusk-l1-sigil' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#c084fc]" />
        </>
      )}
      {frameId === 'dusk-l2-eclipse' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#ddd6fe] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#ddd6fe] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#c084fc] -rotate-45" />
        </>
      )}
      {frameId === 'dusk-l3-spire' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#a855f7] border border-[#f3e8ff]" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
        </>
      )}
      {frameId === 'dusk-l4-astral-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#ddd6fe] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#ddd6fe] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#c084fc] rotate-45" />
        </>
      )}
      {frameId === 'dusk-l5-rift-bastion' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#c084fc] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#a855f7]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e9d5ff]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e9d5ff]" />
        </>
      )}
      {frameId === 'dusk-l6-abyssal-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#a855f7] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#c084fc] rotate-45" />
        </>
      )}
      {frameId === 'crimson-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rotate-45 bg-[#f87171]" />
        </>
      )}
      {frameId === 'crimson-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#fca5a5] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#fca5a5] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#dc2626] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#dc2626] -rotate-45" />
        </>
      )}
      {frameId === 'crimson-l3-horned' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#ef4444] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#f87171]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#f87171]" />
        </>
      )}
      {frameId === 'crimson-l4-blood-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fca5a5] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fca5a5] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#ef4444] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#ef4444] rotate-45" />
        </>
      )}
      {frameId === 'crimson-l5-warlord-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#ef4444] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fecaca]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fecaca]" />
        </>
      )}
      {frameId === 'crimson-l6-abyssal-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#ef4444] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#ef4444] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#ef4444] rotate-45" />
        </>
      )}
      {/* Tidemir Swatches */}
      {frameId === 'tide-l1-shell' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#7dd3fc]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#7dd3fc]" />
        </>
      )}
      {frameId === 'tide-l2-coral' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#38bdf8] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#0284c7] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#0284c7] -rotate-45" />
        </>
      )}
      {frameId === 'tide-l3-abyssal' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#0ea5e9] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#38bdf8]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#38bdf8]" />
        </>
      )}
      {frameId === 'tide-l4-kraken-fins' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#67e8f9] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#67e8f9] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#06b6d4] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#06b6d4] rotate-45" />
        </>
      )}
      {frameId === 'tide-l5-maelstrom-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#0284c7] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#38bdf8]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#bae6fd]" />
        </>
      )}
      {frameId === 'tide-l6-leviathan-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#0284c7] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#38bdf8]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#38bdf8] rotate-45" />
        </>
      )}
      {/* Zephyra Swatches */}
      {frameId === 'zephyr-l1-feather' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 bg-[#5eead4] rotate-45" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 bg-[#5eead4] rotate-45" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 bg-[#5eead4] rotate-45" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 bg-[#5eead4] rotate-45" />
        </>
      )}
      {frameId === 'zephyr-l2-arrow' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#2dd4bf] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#2dd4bf] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#0d9488] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#0d9488] -rotate-45" />
        </>
      )}
      {frameId === 'zephyr-l3-storm-quiver' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#14b8a6] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#2dd4bf]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#2dd4bf]" />
        </>
      )}
      {frameId === 'zephyr-l4-falcon-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#99f6e4] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#99f6e4] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#14b8a6] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#14b8a6] rotate-45" />
        </>
      )}
      {frameId === 'zephyr-l5-tempest-bastion' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#0d9488] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#2dd4bf]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ccfbf1]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ccfbf1]" />
        </>
      )}
      {frameId === 'zephyr-l6-sky-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#0d9488] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#2dd4bf]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#2dd4bf] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#2dd4bf] rotate-45" />
        </>
      )}
      {/* Gravehowl Swatches */}
      {frameId === 'howl-l1-bone' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 bg-[#c084fc] rotate-45" />
        </>
      )}
      {frameId === 'howl-l2-fang-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#a855f7] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#a855f7] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#7e22ce] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#7e22ce] -rotate-45" />
        </>
      )}
      {frameId === 'howl-l3-spectral' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#9333ea] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
        </>
      )}
      {frameId === 'howl-l4-shadow-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#d8b4fe] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#d8b4fe] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#9333ea] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#9333ea] rotate-45" />
        </>
      )}
      {frameId === 'howl-l5-nether-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#7e22ce] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e9d5ff]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#e9d5ff]" />
        </>
      )}
      {frameId === 'howl-l6-cerberus-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#7e22ce] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#c084fc] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#c084fc] rotate-45" />
        </>
      )}
      {/* Ironvow Swatches */}
      {frameId === 'vow-l1-rivet' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fbbf24]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fbbf24]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fbbf24]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fbbf24]" />
        </>
      )}
      {frameId === 'vow-l2-iron-plate' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#f59e0b] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#f59e0b] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#b45309] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#b45309] -rotate-45" />
        </>
      )}
      {frameId === 'vow-l3-furnace' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#d97706] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fbbf24]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fbbf24]" />
        </>
      )}
      {frameId === 'vow-l4-steam-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fde68a] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fde68a] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#d97706] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#d97706] rotate-45" />
        </>
      )}
      {frameId === 'vow-l5-dreadnought-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#b45309] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#f59e0b]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef3c7]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef3c7]" />
        </>
      )}
      {frameId === 'vow-l6-colossus-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#b45309] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fbbf24]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#fbbf24] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#fbbf24] rotate-45" />
        </>
      )}
      {/* Pyresoul Swatches */}
      {frameId === 'pyre-l1-ash' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fdba74]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fdba74]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fdba74]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fdba74]" />
        </>
      )}
      {frameId === 'pyre-l2-cinder' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#fb923c] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#fb923c] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#ea580c] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#ea580c] -rotate-45" />
        </>
      )}
      {frameId === 'pyre-l3-solar-crest' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#f97316] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fb923c]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fb923c]" />
        </>
      )}
      {frameId === 'pyre-l4-phoenix-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fed7aa] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fed7aa] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#f97316] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#f97316] rotate-45" />
        </>
      )}
      {frameId === 'pyre-l5-solstice-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#ea580c] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#fb923c]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ffedd5]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ffedd5]" />
        </>
      )}
      {frameId === 'pyre-l6-supernova-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#ea580c] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fb923c]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#fb923c] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#fb923c] rotate-45" />
        </>
      )}
      {/* Drakos Swatches */}
      {frameId === 'drak-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fb923c]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fb923c]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fb923c]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fb923c]" />
        </>
      )}
      {frameId === 'drak-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#f97316] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#f97316] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#c2410c] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#c2410c] -rotate-45" />
        </>
      )}
      {frameId === 'drak-l3-crag' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#ef4444] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fb923c]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fb923c]" />
        </>
      )}
      {frameId === 'drak-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fdba74] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fdba74] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#ea580c] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#ea580c] rotate-45" />
        </>
      )}
      {frameId === 'drak-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#dc2626] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#fb923c]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ffedd5]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#ffedd5]" />
        </>
      )}
      {frameId === 'drak-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#dc2626] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#f97316]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#f97316] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#f97316] rotate-45" />
        </>
      )}
      {/* Valoris Swatches */}
      {frameId === 'val-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#fde047]" />
        </>
      )}
      {frameId === 'val-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#facc15] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#facc15] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#ca8a04] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#ca8a04] -rotate-45" />
        </>
      )}
      {frameId === 'val-l3-sanctum' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#eab308] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fde047]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#fde047]" />
        </>
      )}
      {frameId === 'val-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fef9c3] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fef9c3] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#eab308] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#eab308] rotate-45" />
        </>
      )}
      {frameId === 'val-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#ca8a04] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#facc15]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef9c3]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fef9c3]" />
        </>
      )}
      {frameId === 'val-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#eab308] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#fde047]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#facc15] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#facc15] rotate-45" />
        </>
      )}
      {/* Umbris Swatches */}
      {frameId === 'umb-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#c084fc]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#c084fc]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#c084fc]" />
        </>
      )}
      {frameId === 'umb-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#a855f7] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#a855f7] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#7e22ce] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#7e22ce] -rotate-45" />
        </>
      )}
      {frameId === 'umb-l3-spire' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#9333ea] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#c084fc]" />
        </>
      )}
      {frameId === 'umb-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#e9d5ff] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#e9d5ff] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#9333ea] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#9333ea] rotate-45" />
        </>
      )}
      {frameId === 'umb-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#6d28d9] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#a855f7]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#f3e8ff]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#f3e8ff]" />
        </>
      )}
      {frameId === 'umb-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#7e22ce] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#c084fc]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#a855f7] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#a855f7] rotate-45" />
        </>
      )}
      {/* Sylphora Swatches */}
      {frameId === 'sylph-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#5eead4]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#5eead4]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#5eead4]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#5eead4]" />
        </>
      )}
      {frameId === 'sylph-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#2dd4bf] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#2dd4bf] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#0f766e] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#0f766e] -rotate-45" />
        </>
      )}
      {frameId === 'sylph-l3-antler' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#14b8a6] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#5eead4]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#5eead4]" />
        </>
      )}
      {frameId === 'sylph-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#ccfbf1] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#ccfbf1] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#14b8a6] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#14b8a6] rotate-45" />
        </>
      )}
      {frameId === 'sylph-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#0f766e] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#2dd4bf]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#f0fdfa]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#f0fdfa]" />
        </>
      )}
      {frameId === 'sylph-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#0d9488] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#5eead4]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#2dd4bf] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#2dd4bf] rotate-45" />
        </>
      )}
      {/* Vorgrim Swatches */}
      {frameId === 'vorg-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#4ade80]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#4ade80]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#4ade80]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#4ade80]" />
        </>
      )}
      {frameId === 'vorg-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#22c55e] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#22c55e] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#15803d] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#15803d] -rotate-45" />
        </>
      )}
      {frameId === 'vorg-l3-scythe' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#16a34a] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#4ade80]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#4ade80]" />
        </>
      )}
      {frameId === 'vorg-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#bbf7d0] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#bbf7d0] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#16a34a] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#16a34a] rotate-45" />
        </>
      )}
      {frameId === 'vorg-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#15803d] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#22c55e]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#dcfce7]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#dcfce7]" />
        </>
      )}
      {frameId === 'vorg-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#15803d] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#4ade80]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#22c55e] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#22c55e] rotate-45" />
        </>
      )}
      {/* Astralon Swatches */}
      {frameId === 'astr-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#60a5fa]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#60a5fa]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#60a5fa]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#60a5fa]" />
        </>
      )}
      {frameId === 'astr-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#3b82f6] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#3b82f6] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#1d4ed8] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#1d4ed8] -rotate-45" />
        </>
      )}
      {frameId === 'astr-l3-orrery' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#2563eb] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#60a5fa]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#60a5fa]" />
        </>
      )}
      {frameId === 'astr-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#bfdbfe] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#bfdbfe] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#2563eb] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#2563eb] rotate-45" />
        </>
      )}
      {frameId === 'astr-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#1d4ed8] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#3b82f6]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#dbeafe]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#dbeafe]" />
        </>
      )}
      {frameId === 'astr-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#1d4ed8] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#60a5fa]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#3b82f6] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#3b82f6] rotate-45" />
        </>
      )}
      {/* Malakor Swatches */}
      {frameId === 'mala-l1-plate' && (
        <>
          <span className="pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full bg-[#f87171]" />
          <span className="pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full bg-[#f87171]" />
          <span className="pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full bg-[#f87171]" />
          <span className="pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full bg-[#f87171]" />
        </>
      )}
      {frameId === 'mala-l2-bevel' && (
        <>
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 bg-[#ef4444] -rotate-45" />
          <span className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 bg-[#ef4444] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 bg-[#b91c1c] rotate-45" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 bg-[#b91c1c] -rotate-45" />
        </>
      )}
      {frameId === 'mala-l3-horns' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#dc2626] border border-white" />
          <span className="pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#f87171]" />
          <span className="pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 bg-[#f87171]" />
        </>
      )}
      {frameId === 'mala-l4-wings' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 bg-[#fecaca] -rotate-12" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 bg-[#fecaca] rotate-12" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 bg-[#dc2626] rotate-45" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 bg-[#dc2626] rotate-45" />
        </>
      )}
      {frameId === 'mala-l5-aegis' && (
        <>
          <span className="pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 bg-[#b91c1c] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 bg-[#ef4444]" />
          <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fee2e2]" />
          <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-[#fee2e2]" />
        </>
      )}
      {frameId === 'mala-l6-apex' && (
        <>
          <span className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 bg-[#b91c1c] border border-white" />
          <span className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 bg-[#f87171]" />
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 bg-[#ef4444] rotate-45" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 bg-[#ef4444] rotate-45" />
        </>
      )}
      {/* Nyxaris, Thornguard, Kryovex, Aurelius, Voltcaliber, Veilwing, Cindermaw, Basaltion, Solarion, Plagueborn, Riftwarden, Glaciermaw Swatches */}
      {(frameId === 'nyx-l1-plate' || frameId === 'thorn-l1-plate' || frameId === 'kryo-l1-plate' || frameId === 'aure-l1-plate' || frameId === 'vcal-l1-plate' || frameId === 'vwng-l1-plate' || frameId === 'cind-l1-plate' || frameId === 'bslt-l1-plate' || frameId === 'slrn-l1-plate' || frameId === 'plag-l1-plate' || frameId === 'rftw-l1-plate' || frameId === 'glac-l1-plate' || frameId === 'morg-l1-plate' || frameId === 'kenj-l1-plate' || frameId === 'thal-l1-plate' || frameId === 'vesp-l1-plate' || frameId === 'kair-l1-plate' || frameId === 'ursa-l1-plate' || frameId === 'rave-l1-plate' || frameId === 'lumi-l1-plate' || frameId === 'vant-l1-plate' || frameId === 'chel-l1-plate' || frameId === 'kits-l1-plate' || frameId === 'arac-l1-plate' || frameId === 'cele-l1-plate' || frameId === 'halv-l1-plate' || frameId === 'sekh-l1-plate' || frameId === 'myce-l1-plate' || frameId === 'neph-l1-plate' || frameId === 'goro-l1-plate' || frameId === 'neri-l1-plate' || frameId === 'vals-l1-plate' || frameId === 'uros-l1-plate' || frameId === 'somn-l1-plate' || frameId === 'antl-l1-plate' || frameId === 'kark-l1-plate' || frameId === 'lili-l1-plate' || frameId === 'vexh-l1-plate' || frameId === 'zafi-l1-plate' || frameId === 'elka-l1-plate' || frameId === 'bris-l1-plate' || frameId === 'noct-l1-plate' || frameId === 'loko-l1-plate' || frameId === 'aeri-l1-plate' || frameId === 'petr-l1-plate' || frameId === 'medu-l1-plate' || frameId === 'khim-l1-plate' || frameId === 'alar-l1-plate' || frameId === 'vekt-l1-plate' || frameId === 'pris-l1-plate' || frameId === 'nix-l1-plate' || frameId === 'bori-l1-plate' || frameId === 'aeli-l1-plate' || frameId === 'malc-l1-plate' || frameId === 'igni-l1-plate') && (() => {
        const dotBg = frameId.startsWith('nyx') ? 'bg-[#c084fc]' : frameId.startsWith('thorn') ? 'bg-[#34d399]' : frameId.startsWith('kryo') ? 'bg-[#22d3ee]' : frameId.startsWith('aure') ? 'bg-[#facc15]' : frameId.startsWith('vcal') ? 'bg-[#60a5fa]' : frameId.startsWith('vwng') ? 'bg-[#d8b4fe]' : frameId.startsWith('cind') ? 'bg-[#fb923c]' : frameId.startsWith('bslt') ? 'bg-[#fbbf24]' : frameId.startsWith('slrn') ? 'bg-[#fde047]' : frameId.startsWith('rftw') ? 'bg-[#38bdf8]' : frameId.startsWith('glac') ? 'bg-[#22d3ee]' : 'bg-[#4ade80]';
        return (
          <>
            <span className={`pointer-events-none absolute top-[1px] left-[1px] w-1 h-1 rounded-full ${dotBg}`} />
            <span className={`pointer-events-none absolute top-[1px] right-[1px] w-1 h-1 rounded-full ${dotBg}`} />
            <span className={`pointer-events-none absolute bottom-[1px] left-[1px] w-1 h-1 rounded-full ${dotBg}`} />
            <span className={`pointer-events-none absolute bottom-[1px] right-[1px] w-1 h-1 rounded-full ${dotBg}`} />
          </>
        );
      })()}
      {(frameId === 'nyx-l2-bevel' || frameId === 'thorn-l2-bevel' || frameId === 'kryo-l2-bevel' || frameId === 'aure-l2-bevel' || frameId === 'vcal-l2-bevel' || frameId === 'vwng-l2-bevel' || frameId === 'cind-l2-bevel' || frameId === 'bslt-l2-bevel' || frameId === 'slrn-l2-bevel' || frameId === 'plag-l2-bevel' || frameId === 'rftw-l2-bevel' || frameId === 'glac-l2-bevel' || frameId === 'morg-l2-bevel' || frameId === 'kenj-l2-bevel' || frameId === 'thal-l2-bevel' || frameId === 'vesp-l2-bevel' || frameId === 'kair-l2-bevel' || frameId === 'ursa-l2-bevel' || frameId === 'rave-l2-bevel' || frameId === 'lumi-l2-bevel' || frameId === 'vant-l2-bevel' || frameId === 'chel-l2-bevel' || frameId === 'kits-l2-bevel' || frameId === 'arac-l2-bevel' || frameId === 'cele-l2-bevel' || frameId === 'halv-l2-bevel' || frameId === 'sekh-l2-bevel' || frameId === 'myce-l2-bevel' || frameId === 'neph-l2-bevel' || frameId === 'goro-l2-bevel' || frameId === 'neri-l2-bevel' || frameId === 'vals-l2-bevel' || frameId === 'uros-l2-bevel' || frameId === 'somn-l2-bevel' || frameId === 'antl-l2-bevel' || frameId === 'kark-l2-bevel' || frameId === 'lili-l2-bevel' || frameId === 'vexh-l2-bevel' || frameId === 'zafi-l2-bevel' || frameId === 'elka-l2-bevel' || frameId === 'bris-l2-bevel' || frameId === 'noct-l2-bevel' || frameId === 'loko-l2-bevel' || frameId === 'aeri-l2-bevel' || frameId === 'petr-l2-bevel' || frameId === 'medu-l2-bevel' || frameId === 'khim-l2-bevel' || frameId === 'alar-l2-bevel' || frameId === 'vekt-l2-bevel' || frameId === 'pris-l2-bevel' || frameId === 'nix-l2-bevel' || frameId === 'bori-l2-bevel' || frameId === 'aeli-l2-bevel' || frameId === 'malc-l2-bevel' || frameId === 'igni-l2-bevel') && (() => {
        const bevBg = frameId.startsWith('nyx') ? 'bg-[#9333ea]' : frameId.startsWith('thorn') ? 'bg-[#059669]' : frameId.startsWith('kryo') ? 'bg-[#0891b2]' : frameId.startsWith('aure') ? 'bg-[#ca8a04]' : frameId.startsWith('vcal') ? 'bg-[#2563eb]' : frameId.startsWith('vwng') ? 'bg-[#7e22ce]' : frameId.startsWith('cind') ? 'bg-[#ea580c]' : frameId.startsWith('bslt') ? 'bg-[#d97706]' : frameId.startsWith('slrn') ? 'bg-[#eab308]' : frameId.startsWith('rftw') ? 'bg-[#0284c7]' : frameId.startsWith('glac') ? 'bg-[#0891b2]' : 'bg-[#16a34a]';
        return (
          <>
            <span className={`pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-1 ${bevBg} -rotate-45`} />
            <span className={`pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-1 ${bevBg} rotate-45`} />
            <span className={`pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-1 ${bevBg} rotate-45`} />
            <span className={`pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-1 ${bevBg} -rotate-45`} />
          </>
        );
      })()}
      {(frameId === 'nyx-l3-fangs' || frameId === 'thorn-l3-antlers' || frameId === 'kryo-l3-spires' || frameId === 'aure-l3-crest' || frameId === 'vcal-l3-coils' || frameId === 'vwng-l3-crescents' || frameId === 'cind-l3-fangs' || frameId === 'bslt-l3-crags' || frameId === 'slrn-l3-halos' || frameId === 'plag-l3-horns' || frameId === 'rftw-l3-spires' || frameId === 'glac-l3-fangs' || frameId === 'morg-l3-bones' || frameId === 'kenj-l3-guard' || frameId === 'thal-l3-tentacles' || frameId === 'vesp-l3-fangs' || frameId === 'kair-l3-fists' || frameId === 'ursa-l3-claws' || frameId === 'rave-l3-cutlasses' || frameId === 'lumi-l3-lanterns' || frameId === 'vant-l3-bolts' || frameId === 'chel-l3-shell' || frameId === 'kits-l3-tails' || frameId === 'arac-l3-fangs' || frameId === 'cele-l3-horn' || frameId === 'halv-l3-axes' || frameId === 'sekh-l3-disk' || frameId === 'myce-l3-cap' || frameId === 'neph-l3-fin' || frameId === 'goro-l3-club' || frameId === 'neri-l3-trident' || frameId === 'vals-l3-gears' || frameId === 'uros-l3-coils' || frameId === 'somn-l3-net' || frameId === 'antl-l3-antlers' || frameId === 'kark-l3-claws' || frameId === 'lili-l3-hex' || frameId === 'vexh-l3-helm' || frameId === 'zafi-l3-smoke' || frameId === 'elka-l3-antlers' || frameId === 'bris-l3-tusks' || frameId === 'noct-l3-moon' || frameId === 'loko-l3-boiler' || frameId === 'aeri-l3-talons' || frameId === 'petr-l3-gaze' || frameId === 'medu-l3-serpents' || frameId === 'khim-l3-triad' || frameId === 'alar-l3-mane' || frameId === 'vekt-l3-blades' || frameId === 'pris-l3-prism' || frameId === 'nix-l3-fangs' || frameId === 'bori-l3-anvil' || frameId === 'aeli-l3-thorns' || frameId === 'malc-l3-hex' || frameId === 'igni-l3-magma') && (() => {
        const cBg = frameId.startsWith('nyx') ? 'bg-[#9333ea]' : frameId.startsWith('thorn') ? 'bg-[#059669]' : frameId.startsWith('kryo') ? 'bg-[#0891b2]' : frameId.startsWith('aure') ? 'bg-[#ca8a04]' : frameId.startsWith('vcal') ? 'bg-[#2563eb]' : frameId.startsWith('vwng') ? 'bg-[#7e22ce]' : frameId.startsWith('cind') ? 'bg-[#dc2626]' : frameId.startsWith('bslt') ? 'bg-[#b45309]' : frameId.startsWith('slrn') ? 'bg-[#ca8a04]' : frameId.startsWith('rftw') ? 'bg-[#0284c7]' : frameId.startsWith('glac') ? 'bg-[#0891b2]' : 'bg-[#16a34a]';
        const sBg = frameId.startsWith('nyx') ? 'bg-[#c084fc]' : frameId.startsWith('thorn') ? 'bg-[#34d399]' : frameId.startsWith('kryo') ? 'bg-[#67e8f9]' : frameId.startsWith('aure') ? 'bg-[#fde047]' : frameId.startsWith('vcal') ? 'bg-[#93c5fd]' : frameId.startsWith('vwng') ? 'bg-[#e9d5ff]' : frameId.startsWith('cind') ? 'bg-[#fed7aa]' : frameId.startsWith('bslt') ? 'bg-[#fde68a]' : frameId.startsWith('slrn') ? 'bg-[#fef08a]' : frameId.startsWith('rftw') ? 'bg-[#7dd3fc]' : frameId.startsWith('glac') ? 'bg-[#67e8f9]' : 'bg-[#86efac]';
        return (
          <>
            <span className={`pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${cBg} border border-white`} />
            <span className={`pointer-events-none absolute top-1/2 -left-[2px] -translate-y-1/2 w-1.5 h-2.5 ${sBg}`} />
            <span className={`pointer-events-none absolute top-1/2 -right-[2px] -translate-y-1/2 w-1.5 h-2.5 ${sBg}`} />
          </>
        );
      })()}
      {(frameId === 'nyx-l4-wings' || frameId === 'thorn-l4-wings' || frameId === 'kryo-l4-wings' || frameId === 'aure-l4-wings' || frameId === 'vcal-l4-wings' || frameId === 'vwng-l4-wings' || frameId === 'cind-l4-wings' || frameId === 'bslt-l4-wings' || frameId === 'slrn-l4-wings' || frameId === 'plag-l4-wings' || frameId === 'rftw-l4-wings' || frameId === 'glac-l4-wings' || frameId === 'morg-l4-wings' || frameId === 'kenj-l4-wings' || frameId === 'thal-l4-wings' || frameId === 'vesp-l4-wings' || frameId === 'kair-l4-wings' || frameId === 'ursa-l4-wings' || frameId === 'rave-l4-wings' || frameId === 'lumi-l4-wings' || frameId === 'vant-l4-wings' || frameId === 'chel-l4-wings' || frameId === 'kits-l4-wings' || frameId === 'arac-l4-wings' || frameId === 'cele-l4-wings' || frameId === 'halv-l4-wings' || frameId === 'sekh-l4-wings' || frameId === 'myce-l4-wings' || frameId === 'neph-l4-wings' || frameId === 'goro-l4-wings' || frameId === 'neri-l4-wings' || frameId === 'vals-l4-wings' || frameId === 'uros-l4-wings' || frameId === 'somn-l4-wings' || frameId === 'antl-l4-wings' || frameId === 'kark-l4-wings' || frameId === 'lili-l4-wings' || frameId === 'vexh-l4-wings' || frameId === 'zafi-l4-wings' || frameId === 'elka-l4-wings' || frameId === 'bris-l4-wings' || frameId === 'noct-l4-wings' || frameId === 'loko-l4-wings' || frameId === 'aeri-l4-wings' || frameId === 'petr-l4-wings' || frameId === 'medu-l4-wings' || frameId === 'khim-l4-wings' || frameId === 'alar-l4-wings' || frameId === 'vekt-l4-wings' || frameId === 'pris-l4-wings' || frameId === 'nix-l4-wings' || frameId === 'bori-l4-wings' || frameId === 'aeli-l4-wings' || frameId === 'malc-l4-wings' || frameId === 'igni-l4-wings') && (() => {
        const wBg = frameId.startsWith('nyx') ? 'bg-[#e9d5ff]' : frameId.startsWith('thorn') ? 'bg-[#d1fae5]' : frameId.startsWith('kryo') ? 'bg-[#cffafe]' : frameId.startsWith('aure') ? 'bg-[#fef08a]' : frameId.startsWith('vcal') ? 'bg-[#bfdbfe]' : frameId.startsWith('vwng') ? 'bg-[#f3e8ff]' : frameId.startsWith('cind') ? 'bg-[#ffedd5]' : frameId.startsWith('bslt') ? 'bg-[#fef3c7]' : frameId.startsWith('slrn') ? 'bg-[#fefce8]' : frameId.startsWith('rftw') ? 'bg-[#bae6fd]' : frameId.startsWith('glac') ? 'bg-[#cffafe]' : 'bg-[#dcfce7]';
        const gBg = frameId.startsWith('nyx') ? 'bg-[#9333ea]' : frameId.startsWith('thorn') ? 'bg-[#059669]' : frameId.startsWith('kryo') ? 'bg-[#0891b2]' : frameId.startsWith('aure') ? 'bg-[#ca8a04]' : frameId.startsWith('vcal') ? 'bg-[#f43f5e]' : frameId.startsWith('vwng') ? 'bg-[#22d3ee]' : frameId.startsWith('cind') ? 'bg-[#dc2626]' : frameId.startsWith('bslt') ? 'bg-[#f59e0b]' : frameId.startsWith('slrn') ? 'bg-[#38bdf8]' : frameId.startsWith('rftw') ? 'bg-[#38bdf8]' : frameId.startsWith('glac') ? 'bg-[#06b6d4]' : 'bg-[#a3e635]';
        return (
          <>
            <span className={`pointer-events-none absolute -top-[3px] -left-[3px] w-2.5 h-2.5 ${wBg} -rotate-12`} />
            <span className={`pointer-events-none absolute -top-[3px] -right-[3px] w-2.5 h-2.5 ${wBg} rotate-12`} />
            <span className={`pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2 ${gBg} rotate-45`} />
            <span className={`pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2 ${gBg} rotate-45`} />
          </>
        );
      })()}
      {(frameId === 'nyx-l5-aegis' || frameId === 'thorn-l5-aegis' || frameId === 'kryo-l5-aegis' || frameId === 'aure-l5-aegis' || frameId === 'vcal-l5-aegis' || frameId === 'vwng-l5-aegis' || frameId === 'cind-l5-aegis' || frameId === 'bslt-l5-aegis' || frameId === 'slrn-l5-aegis' || frameId === 'plag-l5-aegis' || frameId === 'rftw-l5-aegis' || frameId === 'glac-l5-aegis' || frameId === 'morg-l5-aegis' || frameId === 'kenj-l5-aegis' || frameId === 'thal-l5-aegis' || frameId === 'vesp-l5-aegis' || frameId === 'kair-l5-aegis' || frameId === 'ursa-l5-aegis' || frameId === 'rave-l5-aegis' || frameId === 'lumi-l5-aegis' || frameId === 'vant-l5-aegis' || frameId === 'chel-l5-aegis' || frameId === 'kits-l5-aegis' || frameId === 'arac-l5-aegis' || frameId === 'cele-l5-aegis' || frameId === 'halv-l5-aegis' || frameId === 'sekh-l5-aegis' || frameId === 'myce-l5-aegis' || frameId === 'neph-l5-aegis' || frameId === 'goro-l5-aegis' || frameId === 'neri-l5-aegis' || frameId === 'vals-l5-aegis' || frameId === 'uros-l5-aegis' || frameId === 'somn-l5-aegis' || frameId === 'antl-l5-aegis' || frameId === 'kark-l5-aegis' || frameId === 'lili-l5-aegis' || frameId === 'vexh-l5-aegis' || frameId === 'zafi-l5-aegis' || frameId === 'elka-l5-aegis' || frameId === 'bris-l5-aegis' || frameId === 'noct-l5-aegis' || frameId === 'loko-l5-aegis' || frameId === 'aeri-l5-aegis' || frameId === 'petr-l5-aegis' || frameId === 'medu-l5-aegis' || frameId === 'khim-l5-aegis' || frameId === 'alar-l5-aegis' || frameId === 'vekt-l5-aegis' || frameId === 'pris-l5-aegis' || frameId === 'nix-l5-aegis' || frameId === 'bori-l5-aegis' || frameId === 'aeli-l5-aegis' || frameId === 'malc-l5-aegis' || frameId === 'igni-l5-aegis') && (() => {
        const aBg = frameId.startsWith('nyx') ? 'bg-[#7e22ce]' : frameId.startsWith('thorn') ? 'bg-[#047857]' : frameId.startsWith('kryo') ? 'bg-[#0e7490]' : frameId.startsWith('aure') ? 'bg-[#a16207]' : frameId.startsWith('vcal') ? 'bg-[#1d4ed8]' : frameId.startsWith('vwng') ? 'bg-[#6b21a8]' : frameId.startsWith('cind') ? 'bg-[#b91c1c]' : frameId.startsWith('bslt') ? 'bg-[#92400e]' : frameId.startsWith('slrn') ? 'bg-[#854d0e]' : frameId.startsWith('rftw') ? 'bg-[#312e81]' : frameId.startsWith('glac') ? 'bg-[#155e75]' : 'bg-[#166534]';
        const bBg = frameId.startsWith('nyx') ? 'bg-[#a855f7]' : frameId.startsWith('thorn') ? 'bg-[#10b981]' : frameId.startsWith('kryo') ? 'bg-[#06b6d4]' : frameId.startsWith('aure') ? 'bg-[#eab308]' : frameId.startsWith('vcal') ? 'bg-[#3b82f6]' : frameId.startsWith('vwng') ? 'bg-[#22d3ee]' : frameId.startsWith('cind') ? 'bg-[#f97316]' : frameId.startsWith('bslt') ? 'bg-[#f59e0b]' : frameId.startsWith('slrn') ? 'bg-[#38bdf8]' : frameId.startsWith('rftw') ? 'bg-[#a855f7]' : frameId.startsWith('glac') ? 'bg-[#f59e0b]' : 'bg-[#4ade80]';
        return (
          <>
            <span className={`pointer-events-none absolute -top-[3px] left-1/2 -translate-x-1/2 w-3 h-2 ${aBg} border border-white`} />
            <span className={`pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2.5 h-2 rotate-45 ${bBg}`} />
            <span className="pointer-events-none absolute top-1/2 -left-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-white/80" />
            <span className="pointer-events-none absolute top-1/2 -right-[3px] -translate-y-1/2 w-2 h-2.5 rotate-45 bg-white/80" />
          </>
        );
      })()}
      {(frameId === 'nyx-l6-apex' || frameId === 'thorn-l6-apex' || frameId === 'kryo-l6-apex' || frameId === 'aure-l6-apex' || frameId === 'vcal-l6-apex' || frameId === 'vwng-l6-apex' || frameId === 'cind-l6-apex' || frameId === 'bslt-l6-apex' || frameId === 'slrn-l6-apex' || frameId === 'plag-l6-apex' || frameId === 'rftw-l6-apex' || frameId === 'glac-l6-apex' || frameId === 'morg-l6-apex' || frameId === 'kenj-l6-apex' || frameId === 'thal-l6-apex' || frameId === 'vesp-l6-apex' || frameId === 'kair-l6-apex' || frameId === 'ursa-l6-apex' || frameId === 'rave-l6-apex' || frameId === 'lumi-l6-apex' || frameId === 'vant-l6-apex' || frameId === 'chel-l6-apex' || frameId === 'kits-l6-apex' || frameId === 'arac-l6-apex' || frameId === 'cele-l6-apex' || frameId === 'halv-l6-apex' || frameId === 'sekh-l6-apex' || frameId === 'myce-l6-apex' || frameId === 'neph-l6-apex' || frameId === 'goro-l6-apex' || frameId === 'neri-l6-apex' || frameId === 'vals-l6-apex' || frameId === 'uros-l6-apex' || frameId === 'somn-l6-apex' || frameId === 'antl-l6-apex' || frameId === 'kark-l6-apex' || frameId === 'lili-l6-apex' || frameId === 'vexh-l6-apex' || frameId === 'zafi-l6-apex' || frameId === 'elka-l6-apex' || frameId === 'bris-l6-apex' || frameId === 'noct-l6-apex' || frameId === 'loko-l6-apex' || frameId === 'aeri-l6-apex' || frameId === 'petr-l6-apex' || frameId === 'medu-l6-apex' || frameId === 'khim-l6-apex' || frameId === 'alar-l6-apex' || frameId === 'vekt-l6-apex' || frameId === 'pris-l6-apex' || frameId === 'nix-l6-apex' || frameId === 'bori-l6-apex' || frameId === 'aeli-l6-apex' || frameId === 'malc-l6-apex' || frameId === 'igni-l6-apex') && (() => {
        const pBg = frameId.startsWith('nyx') ? 'bg-[#7e22ce]' : frameId.startsWith('thorn') ? 'bg-[#047857]' : frameId.startsWith('kryo') ? 'bg-[#0e7490]' : frameId.startsWith('aure') ? 'bg-[#a16207]' : frameId.startsWith('vcal') ? 'bg-[#1d4ed8]' : frameId.startsWith('vwng') ? 'bg-[#6b21a8]' : frameId.startsWith('cind') ? 'bg-[#991b1b]' : frameId.startsWith('bslt') ? 'bg-[#78350f]' : frameId.startsWith('slrn') ? 'bg-[#854d0e]' : frameId.startsWith('rftw') ? 'bg-[#1e1b4b]' : frameId.startsWith('glac') ? 'bg-[#083344]' : 'bg-[#14532d]';
        const xBg = frameId.startsWith('nyx') ? 'bg-[#c084fc]' : frameId.startsWith('thorn') ? 'bg-[#34d399]' : frameId.startsWith('kryo') ? 'bg-[#22d3ee]' : frameId.startsWith('aure') ? 'bg-[#facc15]' : frameId.startsWith('vcal') ? 'bg-[#f43f5e]' : frameId.startsWith('vwng') ? 'bg-[#22d3ee]' : frameId.startsWith('cind') ? 'bg-[#f97316]' : frameId.startsWith('bslt') ? 'bg-[#f59e0b]' : frameId.startsWith('slrn') ? 'bg-[#38bdf8]' : frameId.startsWith('rftw') ? 'bg-[#c084fc]' : frameId.startsWith('glac') ? 'bg-[#fbbf24]' : 'bg-[#a3e635]';
        return (
          <>
            <span className={`pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2 w-2.5 h-3 rotate-45 ${pBg} border border-white`} />
            <span className={`pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-2 h-2.5 rotate-45 ${xBg}`} />
            <span className={`pointer-events-none absolute -top-[2px] -left-[2px] w-2.5 h-2.5 ${xBg} rotate-45`} />
            <span className={`pointer-events-none absolute -top-[2px] -right-[2px] w-2.5 h-2.5 ${xBg} rotate-45`} />
          </>
        );
      })()}
    </div>
  );
};
