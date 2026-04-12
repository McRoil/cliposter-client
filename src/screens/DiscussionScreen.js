// src/screens/DiscussionScreen.js
import React from 'react';
import { C } from '../theme';
import { Logo, LangToggle, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';
import { useLang } from '../LangContext';

export default function DiscussionScreen({ room, myId }) {
  const { socket } = useSocket();
  const { strings } = useLang();
  const isHost = room.hostId === myId;
  const starterIndex = room.players.findIndex(p => p.id === room.startingPlayerId);
  const starter = room.players[starterIndex];
  const orderedPlayers = starterIndex >= 0
    ? [...room.players.slice(starterIndex), ...room.players.slice(0, starterIndex)]
    : room.players;

  return (
    <div style={styles.page}>
      <LangToggle />
      <div style={styles.container}>
        <Logo />

        <div style={styles.banner}>
          <span style={{ fontSize: 28 }}>💬</span>
          <div style={{ flex: 1 }}>
            <p style={{ color: C.text, fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
              {strings.discussion_tagline}
            </p>
            <p style={{ color: C.textSub, fontSize: 14, lineHeight: 1.6 }}>
              {strings.discussion_instruction}
            </p>
          </div>
        </div>

        {starter && (
          <Card accent={C.accentDark} style={{ textAlign: 'center' }}>
            <SectionLabel color={C.accent}>{strings.starting_player}</SectionLabel>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <Avatar emoji={starter.emoji} color={starter.color} size={72} />
            </div>
            <p style={{ fontSize: 24, fontWeight: 800, color: C.text, marginBottom: 4 }}>{starter.name}</p>
            <p style={{ color: C.textSub, fontSize: 14 }}>{strings.goes_first}</p>
            {starter.id === myId && (
              <div style={{ marginTop: 10, padding: '8px 16px', background: C.accent + '22', borderRadius: 10, border: `0.5px solid ${C.accent}55` }}>
                <p style={{ color: C.accent, fontSize: 13, fontWeight: 600 }}>{strings.thats_you_start}</p>
              </div>
            )}
          </Card>
        )}

        <Card>
          <SectionLabel>{strings.player_order}</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {orderedPlayers.map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 12px', borderRadius: 12,
                background: p.id === myId ? C.accent + '15' : C.cardAlt,
                border: `0.5px solid ${p.id === myId ? C.accent + '55' : C.border}`,
              }}>
                <span style={{ color: C.textHint, fontSize: 13, fontWeight: 700, minWidth: 20 }}>{i + 1}</span>
                <Avatar emoji={p.emoji} color={p.color} size={32} />
                <span style={{ color: C.text, fontSize: 14, fontWeight: 500, flex: 1 }}>{p.name}</span>
                {p.id === myId && <span style={{ color: C.accent, fontSize: 12, fontWeight: 600 }}>{strings.you_label}</span>}
                {i === 0 && <span style={{ fontSize: 14 }}>🎤</span>}
              </div>
            ))}
          </div>
        </Card>

        {isHost ? (
          <Btn label={strings.start_voting_btn} onClick={() => socket.emit('start_voting')} />
        ) : (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>⏳ {strings.waiting_for_host_vote}</p>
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
    background: C.card, borderRadius: 16, padding: 16,
    border: `0.5px solid ${C.border}`, marginBottom: 14,
  },
  waitBox: { background: C.card, borderRadius: 14, padding: 16, border: `0.5px solid ${C.border}`, textAlign: 'center' },
};
