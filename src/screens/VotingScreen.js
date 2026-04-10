// src/screens/VotingScreen.js
import React, { useState } from 'react';
import { C } from '../theme';
import { Logo, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';

export default function VotingScreen({ room, myId }) {
  const { socket } = useSocket();
  const [voted, setVoted] = useState(null);
  const hasVoted = room.players.find(p => p.id === myId)?.hasVoted;
  const totalVotes = room.totalVotes;
  const total = room.players.length;

  function castVote(playerId) {
    if (hasVoted || playerId === myId) return;
    setVoted(playerId);
    socket.emit('cast_vote', { votedId: playerId });
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo />
        <p style={styles.tagline}>Who do you think is the impostor?</p>

        {/* Vote progress */}
        <div style={styles.progressBar}>
          <div style={{ color: C.textSub, fontSize: 13, marginBottom: 8 }}>
            {totalVotes}/{total} votes cast
          </div>
          <div style={styles.track}>
            <div style={{ ...styles.fill, width: `${(totalVotes / total) * 100}%` }} />
          </div>
        </div>

        <Card>
          <SectionLabel>Vote for the impostor</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {room.players.map(p => {
              const isMe = p.id === myId;
              const isVoted = voted === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => castVote(p.id)}
                  disabled={hasVoted || isMe}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 14px', borderRadius: 14, cursor: isMe || hasVoted ? 'default' : 'pointer',
                    background: isVoted ? C.red + '18' : C.cardAlt,
                    border: `1.5px solid ${isVoted ? C.red : isMe ? C.border : C.border}`,
                    transition: 'all 0.15s', opacity: isMe ? 0.4 : 1,
                    width: '100%', textAlign: 'left',
                  }}
                >
                  <Avatar emoji={p.emoji} color={p.color} size={40} />
                  <div style={{ flex: 1 }}>
                    <p style={{ color: C.text, fontSize: 15, fontWeight: 600 }}>{p.name}</p>
                    {isMe && <p style={{ color: C.textHint, fontSize: 12 }}>That's you</p>}
                  </div>
                  {p.hasVoted && <span style={{ color: C.green, fontSize: 13 }}>voted ✓</span>}
                  {isVoted && !p.hasVoted && <span style={{ color: C.red, fontSize: 13 }}>your vote</span>}
                </button>
              );
            })}
          </div>
        </Card>

        {!hasVoted && !voted && (
          <p style={{ color: C.textHint, fontSize: 13, textAlign: 'center' }}>
            Tap a player to vote for them as the impostor
          </p>
        )}
        {hasVoted && (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>
              ⏳ Waiting for everyone to vote… ({totalVotes}/{total})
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
  tagline: { color: C.textSub, fontSize: 14, textAlign: 'center', marginBottom: 24, marginTop: 6 },
  progressBar: { background: C.card, borderRadius: 14, padding: '12px 16px', marginBottom: 14, border: `0.5px solid ${C.border}` },
  track: { height: 6, background: C.border, borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', background: C.accent, borderRadius: 3, transition: 'width 0.4s ease' },
  waitBox: { background: C.card, borderRadius: 14, padding: 16, border: `0.5px solid ${C.border}`, textAlign: 'center', marginTop: 8 },
};
