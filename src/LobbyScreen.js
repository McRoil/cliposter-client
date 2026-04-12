// src/screens/VotingScreen.js
import React, { useState } from 'react';
import { C } from '../theme';
import { Logo, LangToggle, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';
import { useLang } from '../LangContext';

export default function VotingScreen({ room, myId }) {
  const { socket } = useSocket();
  const { strings } = useLang();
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
      <LangToggle />
      <div style={styles.container}>
        <Logo />
        <p style={styles.tagline}>{strings.voting_tagline}</p>

        <div style={styles.progressBar}>
          <div style={{ color: C.textSub, fontSize: 13, marginBottom: 8 }}>
            {strings.votes_cast.replace('{voted}', totalVotes).replace('{total}', total)}
          </div>
          <div style={styles.track}>
            <div style={{ ...styles.fill, width: `${(totalVotes / total) * 100}%` }} />
          </div>
        </div>

        <Card>
          <SectionLabel>{strings.vote_for_impostor}</SectionLabel>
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
                    padding: '12px 14px', borderRadius: 14,
                    cursor: isMe || hasVoted ? 'default' : 'pointer',
                    background: isVoted ? C.red + '18' : C.cardAlt,
                    border: `1.5px solid ${isVoted ? C.red : C.border}`,
                    transition: 'all 0.15s', opacity: isMe ? 0.4 : 1,
                    width: '100%', textAlign: 'left',
                  }}
                >
                  <Avatar emoji={p.emoji} color={p.color} size={40} />
                  <div style={{ flex: 1 }}>
                    <p style={{ color: C.text, fontSize: 15, fontWeight: 600 }}>{p.name}</p>
                    {isMe && <p style={{ color: C.textHint, fontSize: 12 }}>{strings.thats_you}</p>}
                  </div>
                  {p.hasVoted && <span style={{ color: C.green, fontSize: 13 }}>{strings.voted_check}</span>}
                  {isVoted && !p.hasVoted && <span style={{ color: C.red, fontSize: 13 }}>{strings.your_vote}</span>}
                </button>
              );
            })}
          </div>
        </Card>

        {!hasVoted && !voted && (
          <p style={{ color: C.textHint, fontSize: 13, textAlign: 'center' }}>{strings.tap_to_vote}</p>
        )}
        {hasVoted && (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>
              ⏳ {strings.waiting_for_votes.replace('{voted}', totalVotes).replace('{total}', total)}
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
