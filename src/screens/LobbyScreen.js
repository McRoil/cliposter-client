// src/screens/LobbyScreen.js
import React, { useState } from 'react';
import { C } from '../theme';
import { Logo, Btn, Card, SectionLabel, Avatar, PlayerChip, Tag } from '../components';
import { THEMES, MIX_THEME, getPairsForTheme, randomFrom } from '../clips';
import { useSocket } from '../SocketContext';

export default function LobbyScreen({ room, myId }) {
  const { socket } = useSocket();
  const [selectedTheme, setSelectedTheme] = useState(null);
  const isHost = room.hostId === myId;
  const allThemes = [...THEMES, MIX_THEME];

  const shareUrl = `${window.location.origin}?join=${room.code}`;

  function copyLink() { navigator.clipboard.writeText(shareUrl); }
  function copyCode() { navigator.clipboard.writeText(room.code); }

  function handleStart() {
    if (!selectedTheme) return;
    const pairs = getPairsForTheme(selectedTheme);
    const clipPair = randomFrom(pairs);
    socket.emit('start_game', { theme: selectedTheme, clipPair });
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo />
        <p style={styles.tagline}>Waiting for players…</p>

        {/* Room code card */}
        <Card style={{ textAlign: 'center' }}>
          <SectionLabel>Room code</SectionLabel>
          <div style={styles.codeDisplay}>{room.code}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <Btn label="Copy code" onClick={copyCode} variant="ghost" style={{ flex: 1 }} />
            <Btn label="Copy invite link" onClick={copyLink} variant="ghost" style={{ flex: 1 }} />
          </div>
        </Card>

        {/* Players */}
        <Card>
          <SectionLabel>{room.players.length} Player{room.players.length !== 1 ? 's' : ''}</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {room.players.map(p => <PlayerChip key={p.id} player={p} />)}
          </div>
          {room.players.length < 2 && (
            <p style={{ color: C.textHint, fontSize: 12, marginTop: 10, textAlign: 'center' }}>
              Need at least 2 players to start
            </p>
          )}
        </Card>

        {/* Theme picker — host only */}
        {isHost && (
          <Card>
            <SectionLabel>Choose a theme</SectionLabel>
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
                </button>
              ))}
            </div>
            <Btn
              label={room.players.length < 2 ? 'Need more players' : !selectedTheme ? 'Select a theme first' : `Start game →`}
              onClick={handleStart}
              disabled={!selectedTheme || room.players.length < 2}
              style={{ marginTop: 12 }}
            />
          </Card>
        )}

        {!isHost && (
          <Card style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>⏳</div>
            <p style={{ color: C.textSub, fontSize: 14 }}>
              Waiting for the host to start the game…
            </p>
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
  codeDisplay: {
    fontSize: 52, fontWeight: 800, letterSpacing: 10,
    color: C.accent, fontFamily: 'monospace', lineHeight: 1,
  },
  themeGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  themeBtn: {
    padding: '16px 12px', borderRadius: 14, border: '1.5px solid',
    cursor: 'pointer', display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: 6, transition: 'all 0.15s',
  },
};
