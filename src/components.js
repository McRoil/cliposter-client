// src/components.js
import React from 'react';
import { C } from './theme';
import { useLang } from './LangContext';

export function Logo({ size = 32 }) {
  const { strings } = useLang();
  return (
    <div style={{ textAlign: 'center', marginBottom: 4 }}>
      <div dir="ltr" style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline' }}>
        <span style={{ fontSize: size, fontWeight: 800, color: C.text, letterSpacing: -1 }}>Clip</span>
        <span style={{ fontSize: size, fontWeight: 800, color: C.accent, letterSpacing: -1 }}>oster</span>
      </div>
      <div style={{ fontSize: 12, color: C.textHint, marginTop: 2, fontWeight: 400 }}>
        {strings.logo_sub}
      </div>
    </div>
  );
}

export function LangToggle() {
  const { toggle } = useLang();
  return (
    <button
      onClick={toggle}
      style={{
        position: 'fixed', top: 16, right: 16,
        background: C.cardAlt, border: `0.5px solid ${C.border}`,
        borderRadius: 10, padding: '6px 12px',
        color: C.textSub, fontSize: 12, fontWeight: 600,
        cursor: 'pointer', zIndex: 1000, letterSpacing: 0.3,
        direction: 'ltr',
      }}
    >
      Language | שפה
    </button>
  );
}

export function Avatar({ emoji, color, name, size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color + '25', border: `1.5px solid ${color}60`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.45, flexShrink: 0,
    }}>
      {emoji || name?.[0]?.toUpperCase()}
    </div>
  );
}

export function Btn({ label, onClick, variant = 'primary', disabled = false, style = {}, fullWidth = true }) {
  const variants = {
    primary: { background: C.accentDark, border: C.accentDark,   color: '#fff' },
    danger:  { background: C.redBg,      border: C.red + '60',   color: C.red },
    ghost:   { background: 'transparent', border: C.border,      color: C.textSub },
    success: { background: C.greenBg,    border: C.green + '60', color: C.green },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: fullWidth ? '100%' : 'auto',
        padding: '14px 24px', borderRadius: 14,
        border: `1px solid ${v.border}`,
        background: v.background, color: v.color,
        fontSize: 15, fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'opacity 0.15s', ...style,
      }}
    >
      {label}
    </button>
  );
}

export function Card({ children, style = {}, accent }) {
  return (
    <div style={{
      background: C.card, borderRadius: 20,
      border: `0.5px solid ${accent || C.border}`,
      padding: 20, marginBottom: 14, ...style,
    }}>
      {children}
    </div>
  );
}

export function SectionLabel({ children, color }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 700, color: color || C.textHint,
      letterSpacing: '1.1px', marginBottom: 10, textTransform: 'uppercase',
    }}>
      {children}
    </div>
  );
}

export function Input({ value, onChange, placeholder, maxLength, style = {} }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      style={{
        width: '100%', padding: '12px 16px',
        borderRadius: 12, border: `0.5px solid ${C.border}`,
        background: C.cardAlt, color: C.text, fontSize: 15,
        outline: 'none', ...style,
      }}
    />
  );
}

export function Tag({ children, color }) {
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 600,
      background: (color || C.accent) + '22', color: color || C.accent,
      border: `0.5px solid ${(color || C.accent)}55`,
    }}>
      {children}
    </span>
  );
}

export function PlayerChip({ player, showHost = true }) {
  const { strings } = useLang();
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: C.cardAlt, borderRadius: 12, padding: '8px 12px',
      border: `0.5px solid ${player.color}40`,
    }}>
      <Avatar emoji={player.emoji} color={player.color} size={32} />
      <span style={{ color: C.text, fontSize: 14, fontWeight: 500 }}>{player.name}</span>
      {showHost && player.isHost && <Tag color={C.accent}>{strings.host_label}</Tag>}
    </div>
  );
}
