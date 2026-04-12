// src/screens/LobbyScreen.js
import React, { useState } from 'react';
import { C } from '../theme';
import { Logo, LangToggle, Btn, Card, SectionLabel, PlayerChip } from '../components';
import { THEMES, MIX_THEME, getPairsForTheme, randomFrom } from '../clips';
import { useSocket } from '../SocketContext';
import { useLang } from '../LangContext';

export default function LobbyScreen({ room, myId }) {
  const { socket } = useSocket();
  const { strings } = useLang();
  const [selectedTheme, setSelectedTheme] = useState(null);
  const isHost = room.hostId === myId;
  const allThemes = [...THEMES, { ...MIX_THEME, name: strings.theme_mix, description: strings.theme_mix_desc }];

  const shareUrl = `${window.location.origin}?join=${room.code}`;

  function handleStart() {
    if (!selectedTheme) return;
    const pairs = getPairsForTheme(selectedTheme);
    const clipPair = randomFrom(pairs);
    socket.emit('start_game', { theme: selectedTheme, clipPair });
  }

  return (
    <div style={styles.page}>
      <LangToggle />
      <div style={styles.container}>
        <Logo />
        <p style={styles.tagline}>{strings.waiting_for_players}</p>

        {/* Room code */}
        <Card style={{ textAlign: 'center' }}>
          <SectionLabel>{strings.room_code}</SectionLabel>
          <div style={styles.codeDisplay}>{room.code}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <Btn label={strings.copy_code} onClick={() => navigator.clipboard.writeText(room.code)} variant="ghost" style={{ flex: 1 }} />
            <Btn label={strings.copy_link} onClick={() => navigator.clipboard.writeText(shareUrl)} variant="ghost" style={{ flex: 1 }} />
          </div>
        </Card>

        {/* Players */}
        <Card>
          <SectionLabel>{strings.players} ({room.players.length})</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {room.players.map(p => <PlayerChip key={p.id} player={p} />)}
          </div>
          {room.players.length < 2 && (
            <p style={{ color: C.textHint, fontSize: 12, marginTop: 10, textAlign: 'center' }}>
              {strings.need_2_players}
            </p>
          )}
        </Card>

        {/* Theme picker — host only */}
        {isHost && (
          <Card>
            <SectionLabel>{strings.choose_theme}</SectionLabel>
            <div style={styles.themeGrid}>
              {allThemes.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTheme(t.id)}
                  style={{
                    ...styles.themeBtn,
                    borderColor: selectedTheme === t.id ? t.color : C.border,
                    background: selectedTheme === t.id ? t.color + '18' : C.cardAlt,
                  }}
                >
                  <span style={{ fontSize: 30 }}>{t.emoji}</span>
                  <span style={{ color: selectedTheme === t.id ? t.color : C.text, fontSize: 13, fontWeight: 600 }}>
                    {t.name}
                  </span>
                  {t.description && (
                    <span style={{ color: C.textHint, fontSize: 11 }}>{t.description}</span>
                  )}
                </button>
              ))}
            </div>
            <Btn
              label={
                room.players.length < 2 ? strings.need_more_players
                : !selectedTheme ? strings.select_theme_first
                : strings.start_game
              }
              onClick={handleStart}
              disabled={!selectedTheme || room.players.length < 2}
              style={{ marginTop: 12 }}
            />
          </Card>
        )}

        {!isHost && (
          <Card style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>⏳</div>
            <p style={{ color: C.textSub, fontSize: 14 }}>{strings.waiting_for_host}</p>
          </Card>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 480, paddingTop: 40 },
  tagline: { color: C.textSub, fontSize: 14, textAlign: 'center', marginBottom: 24, marginTop: 6 },
  codeDisplay: { fontSize: 52, fontWeight: 800, letterSpacing: 10, color: C.accent, fontFamily: 'monospace', lineHeight: 1 },
  themeGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  themeBtn: {
    padding: '16px 12px', borderRadius: 14, border: '1.5px solid',
    cursor: 'pointer', display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: 6, transition: 'all 0.15s',
  },
};
