// src/screens/ResultsScreen.js
import React from 'react';
import { C } from '../theme';
import { Logo, LangToggle, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';
import { useLang } from '../LangContext';

export default function ResultsScreen({ room, myId }) {
  const { socket } = useSocket();
  const { strings } = useLang();
  const isHost = room.hostId === myId;
  const result = room.voteResult;
  if (!result) return null;

  const impostor   = room.players.find(p => p.id === result.impostorId);
  const mostVoted  = room.players.find(p => p.id === result.mostVotedId);
  const correct    = result.correct;
  const impostorIsMe = result.impostorId === myId;

  function resultSubtext() {
    if (correct) return strings.correctly_identified.replace('{name}', impostor?.name);
    if (result.tie) return strings.tie_escaped.replace('{name}', impostor?.name);
    return strings.wrong_vote.replace('{voted}', mostVoted?.name).replace('{impostor}', impostor?.name);
  }

  return (
    <div style={styles.page}>
      <LangToggle />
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
              {correct ? strings.impostor_caught : strings.impostor_escaped}
            </p>
            <p style={{ color: C.textSub, fontSize: 14, marginTop: 4 }}>{resultSubtext()}</p>
          </div>
        </div>

        {/* Impostor reveal */}
        {impostor && (
          <Card style={{ textAlign: 'center' }} accent={C.red + '55'}>
            <SectionLabel>{strings.the_impostor}</SectionLabel>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <Avatar emoji={impostor.emoji} color={impostor.color} size={80} />
            </div>
            <p style={{ fontSize: 24, fontWeight: 800, color: C.text }}>{impostor.name}</p>
            {impostorIsMe && (
              <div style={{ marginTop: 10, padding: '8px 14px', background: C.redBg, borderRadius: 10, border: `0.5px solid ${C.red}55`, display: 'inline-block' }}>
                <p style={{ color: C.red, fontSize: 13, fontWeight: 600 }}>{strings.you_were_impostor}</p>
              </div>
            )}
          </Card>
        )}

        {/* Vote breakdown */}
        <Card>
          <SectionLabel>{strings.vote_breakdown}</SectionLabel>
          {room.players.map(p => {
            const votesReceived = result.tally?.[p.id] || 0;
            const pct = room.players.length > 0 ? (votesReceived / room.players.length) * 100 : 0;
            const isImpostor = p.id === result.impostorId;
            return (
              <div key={p.id} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Avatar emoji={p.emoji} color={p.color} size={28} />
                  <span style={{ color: C.text, fontSize: 14, flex: 1 }}>{p.name}</span>
                  {isImpostor && (
                    <span style={{ color: C.red, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>
                      {strings.impostor_label}
                    </span>
                  )}
                  <span style={{ color: C.textSub, fontSize: 13 }}>
                    {strings.votes_label.replace('{n}', votesReceived)}
                  </span>
                </div>
                <div style={{ height: 6, background: C.border, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3, transition: 'width 0.6s ease',
                    width: `${pct}%`, background: isImpostor ? C.red : C.accent,
                  }} />
                </div>
              </div>
            );
          })}
        </Card>

        {isHost ? (
          <Btn label={strings.play_again} onClick={() => socket.emit('play_again')} />
        ) : (
          <div style={styles.waitBox}>
            <p style={{ color: C.textSub, fontSize: 14 }}>⏳ {strings.waiting_host_new_round}</p>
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
