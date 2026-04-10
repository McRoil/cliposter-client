// src/screens/DiscussionScreen.js
import React from 'react';
import { C, AVATAR_COLORS } from '../theme';
import { Logo, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';

export default function DiscussionScreen({ room, myId }) {
  const { socket } = useSocket();
  const isHost = room.hostId === myId;
  const starter = room.players.find(p => p.id === room.startingPlayerId);
  const starterIndex = room.players.findIndex(p => p.id === room.startingPlayerId);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo />

        {/* Instruction banner */}
        <div style={styles.banner}>
          <span style={{ fontSize: 28 }}>💬</span>
          <p style={styles.bannerText}>
            Begin the discussion! Go around the group — each player says <strong style={{ color: C.accent }}>one word</strong> that relates to their clip.
          </p>
        </div>

        {/* Starting player */}
        {starter && (
          <Card accent={C.accentDark} style={{ textAlign: 'center' }}>
            <SectionLabel color={C.accent}>Starting player</SectionLabel>
            <Avatar
              emoji={starter.emoji}
              color={starter.color}
              size={80}
              style={{ margin: '0 auto 12px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <Avatar emoji={starter.emoji} color={starter.color} size={72} />
            </div>
            <p style={{ fontSize: 24, fontWeight: 800, color: C.text, marginBottom: 4 }}>
              {starter.name}
            </p>
            <p style={{ color: C.textSub, fontSize: 14 }}>goes first</p>
            {starter.id === myId && (
              <div style={{ marginTop: 10, padding: '8px 16px', background: C.accent + '22', borderRadius: 10, border: `0.5px solid ${C.accent}55` }}>
                <p style={{ color: C.accent, fontSize: 13, fontWeight: 600 }}>That's you! You start 🎤</p>
              </div>
            )}
          </Card>
        )}

        {/* Player order */}
        <Card>
          <SectionLabel>Player order</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[...room.players.slice(starterIndex), ...room.players.slice(0, starterIndex)].map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 12px', borderRadius: 12,
                background: p.id === myId ? C.accent + '15' : C.cardAlt,
                border: `0.5px solid ${p.id === myId ? C.accent + '55' : C.border}`,
              }}>
                <span style={{ color: C.textHint, fontSize: 13, fontWeight: 700, minWidth: 20 }}>{i + 1}</span>
                <Avatar emoji={p.emoji} color={p.color} size={32} />
                <span style={{ color: C.text, fontSize: 14, fontWeight: 500, flex: 1 }}>{p.name}</span>
                {p.id === myId && <span style={{ color: C.accent, fontSize: 12, fontWeight: 600 }}>you</span>}
                {i === 0 && <span style={{ fontSize: 14 }}>🎤</span>}
              </div>
            ))}
          </div>
        </Card>

        {/* Host starts voting */}
        {isHost ? (
          <Btn
            label="Everyone spoke — start voting →"
            onClick={() => socket.emit('start_voting')}
          />
        ) : (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>
              ⏳ Waiting for the host to start voting…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 480, paddingTop: 40 },
  banner: {
    display: 'flex', gap: 12, alignItems: 'flex-start',
    background: C.card, borderRadius: 16, padding: '16px',
    border: `0.5px solid ${C.border}`, marginBottom: 14,
  },
  bannerText: { color: C.textSub, fontSize: 14, lineHeight: 1.6, flex: 1 },
  waitBox: {
    background: C.card, borderRadius: 14, padding: 16,
    border: `0.5px solid ${C.border}`, textAlign: 'center',
  },
};
