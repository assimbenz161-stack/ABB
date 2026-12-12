import React from 'react';
import {
  Axe,
  Crosshair,
  Droplet,
  Flame,
  Gem,
  Heart,
  HeartPulse,
  Plus,
  Shield,
  Skull,
  Sparkles,
  Sword,
  Swords,
  Zap,
} from 'lucide-react';
import type { AttackIconId, HealthIconId } from '../types/game';

interface AttackStatIconProps {
  icon?: AttackIconId;
  color?: string;
  sizePx?: number;
  className?: string;
}

export const AttackStatIcon: React.FC<AttackStatIconProps> = ({
  icon = 'sword',
  color,
  sizePx = 15,
  className = '',
}) => {
  if (icon === 'none') return null;

  const style: React.CSSProperties = {
    width: `${sizePx}px`,
    height: `${sizePx}px`,
    ...(color ? { color } : {}),
  };
  const sharedClass = `shrink-0 ${color ? '' : 'text-slate-200'} ${className}`.trim();

  switch (icon) {
    case 'swords':
      return <Swords className={sharedClass} style={style} />;
    case 'axe':
      return <Axe className={sharedClass} style={style} />;
    case 'flame':
      return <Flame className={sharedClass} style={style} />;
    case 'zap':
    case 'bolt':
      return <Zap className={sharedClass} style={style} />;
    case 'skull':
      return <Skull className={sharedClass} style={style} />;
    case 'crosshair':
      return <Crosshair className={sharedClass} style={style} />;
    case 'sword':
    default:
      return <Sword className={sharedClass} style={style} />;
  }
};

interface HealthStatIconProps {
  icon?: HealthIconId;
  color?: string;
  sizePx?: number;
  isCritical?: boolean;
  className?: string;
}

export const HealthStatIcon: React.FC<HealthStatIconProps> = ({
  icon = 'heart',
  color,
  sizePx = 15,
  isCritical = false,
  className = '',
}) => {
  if (icon === 'none') return null;

  const filled = icon === 'heart' || icon === 'gem' || icon === 'droplet' || icon === 'shield';
  const style: React.CSSProperties = {
    width: `${sizePx}px`,
    height: `${sizePx}px`,
    ...(isCritical
      ? {}
      : color
      ? { color, ...(filled ? { fill: color } : {}) }
      : {}),
  };

  const defaultColorClass = isCritical
    ? 'text-red-500 fill-red-500'
    : color
    ? ''
    : icon === 'heart'
    ? 'text-rose-500 fill-rose-600'
    : 'text-rose-400';

  const sharedClass = `shrink-0 ${defaultColorClass} ${className}`.trim();

  switch (icon) {
    case 'shield':
      return <Shield className={sharedClass} style={style} />;
    case 'heart-pulse':
      return <HeartPulse className={sharedClass} style={style} />;
    case 'sparkles':
      return <Sparkles className={sharedClass} style={style} />;
    case 'droplet':
      return <Droplet className={sharedClass} style={style} />;
    case 'plus':
      return <Plus className={sharedClass} style={style} strokeWidth={2.8} />;
    case 'gem':
      return <Gem className={sharedClass} style={style} />;
    case 'heart':
    default:
      return <Heart className={sharedClass} style={style} />;
  }
};
