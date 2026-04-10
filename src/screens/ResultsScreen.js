// src/screens/ResultsScreen.js
import React from 'react';
import { C } from '../theme';
import { Logo, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';

export default function ResultsScreen({ room, myId }) {
  const { socket } = useSocket();
  const isHost = room.hostId === myId;
  const result = room.voteResult;
  if (!result) return null;

  const impostor = room.players.find(p => p.id === result.impostorId);
  const mostVoted = room.players.find(p => p.id === result.mostVotedId);
  const correct = result.correct;
  const impostorIsMe = result.impostorId === myId;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo />

        {/* Result banner */}
        <div style={{
          ...styles.banner,
          background: correct ? C.greenBg : C.redBg,
          border: `1px solid ${correct ? C.green + '60' : C.red + '60'}`,
        }}>
          <span style={{ fontSize: 48 }}>{correct ? '🎉' : '🕵️'}</span>
          <div>
            <p style={{ fontSize: 20, fontWeight: 800, color: correct ? C.green : C.red }}>
              {correct ? 'Impostor caught!' : 'Impostor escaped!'}
            </p>
            <p style={{ color: C.textSub, fontSize: 14, marginTop: 4 }}>
              {correct
                ? `The group correctly identified ${impostor?.name}`
                : result.tie
                  ? `It was a tie — ${impostor?.name} slipped away`
                  : `${mostVoted?.name} was voted out — ${impostor?.name} was the impostor`}
            </p>
          </div>
        </div>

        {/* Impostor reveal */}
        {impostor && (
          <Card style={{ textAlign: 'center' }} accent={C.red + '55'}>
            <SectionLabel>The impostor</SectionLabel>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <Avatar emoji={impostor.emoji} color={impostor.color} size={80} />
            </div>
            <p style={{ fontSize: 24, fontWeight: 800, color: C.text }}>{impostor.name}</p>
            {impostorIsMe && (
              <div style={{ marginTop: 10, padding: '8px 14px', background: C.redBg, borderRadius: 10, border: `0.5px solid ${C.red}55`, display: 'inline-block' }}>
                <p style={{ color: C.red, fontSize: 13, fontWeight: 600 }}>You were the impostor!</p>
              </div>
            )}
          </Card>
        )}

        {/* Vote breakdown */}
        <Card>
          <SectionLabel>Vote breakdown</SectionLabel>
          {room.players.map(p => {
            const votesReceived = result.tally?.[p.id] || 0;
            const pct = room.players.length > 0 ? (votesReceived / room.players.length) * 100 : 0;
            const isImpostor = p.id === result.impostorId;
            return (
              <div key={p.id} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Avatar emoji={p.emoji} color={p.color} size={28} />
                  <span style={{ color: C.text, fontSize: 14, flex: 1 }}>{p.name}</span>
                  {isImpostor && <span style={{ color: C.red, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>IMPOSTOR</span>}
                  <span style={{ color: C.textSub, fontSize: 13 }}>{votesReceived} vote{votesReceived !== 1 ? 's' : ''}</span>
                </div>
                <div style={{ height: 6, background: C.border, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3, transition: 'width 0.6s ease',
                    width: `${pct}%`,
                    background: isImpostor ? C.red : C.accent,
                  }} />
                </div>
              </div>
            );
          })}
        </Card>

        {isHost ? (
          <Btn label="Play again" onClick={() => socket.emit('play_again')} />
        ) : (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>⏳ Waiting for host to start a new round…</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 480, paddingTop: 40 },
  banner: { display: 'flex', gap: 14, alignItems: 'center', borderRadius: 18, padding: 20, marginBottom: 14 },
  waitBox: { background: C.card, borderRadius: 14, padding: 16, border: `0.5px solid ${C.border}`, textAlign: 'center' },
};
