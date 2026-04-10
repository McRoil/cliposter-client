// src/screens/PlayingScreen.js
import React, { useState } from 'react';
import { C } from '../theme';
import { Logo, Btn, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';
import { driveUrl } from '../theme';

export default function PlayingScreen({ room, myId, myClip }) {
  const { socket } = useSocket();
  const [watched, setWatched] = useState(false);
  const me = room.players.find(p => p.id === myId);

  function handleReady() {
    socket.emit('player_ready');
    setWatched(true);
  }

  const videoUrl = myClip ? driveUrl(myClip.url) : null;
  const waitingCount = room.players.filter(p => !p.isReady).length;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo />
        <p style={styles.tagline}>Watch your clip — don't show anyone!</p>

        <Card style={{ textAlign: 'center' }}>
          {me && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
              <Avatar emoji={me.emoji} color={me.color} size={40} />
              <span style={{ color: C.text, fontSize: 16, fontWeight: 600 }}>{me.name}</span>
            </div>
          )}

          {/* Video area */}
          {videoUrl ? (
            <div style={styles.videoWrap}>
              <video
                src={videoUrl}
                controls
                autoPlay
                style={styles.video}
                onEnded={() => {}}
              />
            </div>
          ) : (
            <div style={styles.videoPlaceholder}>
              <span style={{ fontSize: 48 }}>🎬</span>
              <p style={{ color: C.textSub, marginTop: 8, fontSize: 14 }}>
                {myClip?.label || 'Your clip is loading…'}
              </p>
            </div>
          )}

          <p style={{ color: C.textHint, fontSize: 12, margin: '12px 0' }}>
            Remember what you saw — you'll say one word about it in the discussion
          </p>

          {!watched ? (
            <Btn label="I've watched my clip ✓" onClick={handleReady} />
          ) : (
            <div style={styles.waitingBox}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>⏳</div>
              <p style={{ color: C.textSub, fontSize: 14 }}>
                Waiting for {waitingCount} more player{waitingCount !== 1 ? 's' : ''}…
              </p>
              <div style={styles.readyList}>
                {room.players.map(p => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Avatar emoji={p.emoji} color={p.color} size={24} />
                    <span style={{ color: p.isReady ? C.green : C.textHint, fontSize: 13 }}>
                      {p.name} {p.isReady ? '✓' : '…'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 480, paddingTop: 40 },
  tagline: { color: C.textSub, fontSize: 14, textAlign: 'center', marginBottom: 24, marginTop: 6 },
  videoWrap: { width: '100%', borderRadius: 14, overflow: 'hidden', background: '#000', marginBottom: 12 },
  video: { width: '100%', display: 'block', maxHeight: 280 },
  videoPlaceholder: {
    width: '100%', aspectRatio: '16/9', background: C.cardAlt,
    borderRadius: 14, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    border: `0.5px solid ${C.border}`,
  },
  waitingBox: {
    background: C.cardAlt, borderRadius: 14, padding: 16,
    border: `0.5px solid ${C.border}`, textAlign: 'center',
  },
  readyList: { display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12, alignItems: 'flex-start', display: 'inline-flex' },
};
