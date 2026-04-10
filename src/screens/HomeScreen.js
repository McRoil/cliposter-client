// src/screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { C, AVATAR_COLORS, AVATAR_EMOJIS } from '../theme';
import { Logo, Btn, Input, Card, SectionLabel, Avatar } from '../components';
import { useSocket } from '../SocketContext';

export default function HomeScreen({ onJoined }) {
  const { socket, connected } = useSocket();
  const [tab, setTab] = useState('create'); // 'create' | 'join'
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(AVATAR_EMOJIS[0]);
  const [selectedColor, setSelectedColor] = useState(AVATAR_COLORS[0].hex);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Read ?join=CODE from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const joinCode = params.get('join');
    if (joinCode) { setCode(joinCode.toUpperCase()); setTab('join'); }
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on('room_created', ({ code }) => { setLoading(false); onJoined(code, name, selectedEmoji, selectedColor); });
    socket.on('room_joined',  ({ code }) => { setLoading(false); onJoined(code, name, selectedEmoji, selectedColor); });
    socket.on('error', ({ message }) => { setError(message); setLoading(false); });
    return () => { socket.off('room_created'); socket.off('room_joined'); socket.off('error'); };
  }, [socket, name, selectedEmoji, selectedColor, onJoined]);

  function handleCreate() {
    if (!name.trim()) { setError('Enter your name first!'); return; }
    setError(''); setLoading(true);
    socket.emit('create_room', { name: name.trim(), emoji: selectedEmoji, color: selectedColor });
  }

  function handleJoin() {
    if (!name.trim()) { setError('Enter your name first!'); return; }
    if (!code.trim()) { setError('Enter the room code!'); return; }
    setError(''); setLoading(true);
    socket.emit('join_room', { code: code.trim().toUpperCase(), name: name.trim(), emoji: selectedEmoji, color: selectedColor });
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Logo size={42} />
        <p style={styles.tagline}>One clip. One liar. Figure it out.</p>

        {/* Avatar picker */}
        <Card>
          <SectionLabel>Your avatar</SectionLabel>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <Avatar emoji={selectedEmoji} color={selectedColor} size={64} />
            <div style={{ flex: 1 }}>
              <Input
                value={name}
                onChange={setName}
                placeholder="Your name…"
                maxLength={20}
              />
            </div>
          </div>

          {/* Emoji grid */}
          <SectionLabel>Emoji</SectionLabel>
          <div style={styles.emojiGrid}>
            {AVATAR_EMOJIS.map(e => (
              <button
                key={e}
                onClick={() => setSelectedEmoji(e)}
                style={{
                  ...styles.emojiBtn,
                  background: selectedEmoji === e ? selectedColor + '30' : 'transparent',
                  border: `1.5px solid ${selectedEmoji === e ? selectedColor : C.border}`,
                }}
              >
                {e}
              </button>
            ))}
          </div>

          {/* Color row */}
          <SectionLabel style={{ marginTop: 12 }}>Color</SectionLabel>
          <div style={styles.colorRow}>
            {AVATAR_COLORS.map(c => (
              <button
                key={c.hex}
                onClick={() => setSelectedColor(c.hex)}
                style={{
                  ...styles.colorBtn,
                  background: c.hex,
                  transform: selectedColor === c.hex ? 'scale(1.25)' : 'scale(1)',
                  boxShadow: selectedColor === c.hex ? `0 0 0 2px ${C.bg}, 0 0 0 4px ${c.hex}` : 'none',
                }}
              />
            ))}
          </div>
        </Card>

        {/* Tabs */}
        <div style={styles.tabs}>
          {['create', 'join'].map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(''); }}
              style={{
                ...styles.tab,
                color: tab === t ? C.accent : C.textSub,
                borderBottom: `2px solid ${tab === t ? C.accent : 'transparent'}`,
              }}
            >
              {t === 'create' ? 'Create room' : 'Join room'}
            </button>
          ))}
        </div>

        {tab === 'create' && (
          <Card>
            <p style={{ color: C.textSub, fontSize: 14, marginBottom: 16 }}>
              Create a room and share the code or link with your friends.
            </p>
            <Btn label={loading ? 'Creating…' : 'Create room'} onClick={handleCreate} disabled={loading || !connected} />
          </Card>
        )}

        {tab === 'join' && (
          <Card>
            <SectionLabel>Room code</SectionLabel>
            <Input
              value={code}
              onChange={v => setCode(v.toUpperCase())}
              placeholder="Enter 4-letter code…"
              maxLength={4}
              style={{ letterSpacing: 6, fontSize: 22, fontWeight: 700, textAlign: 'center', marginBottom: 12 }}
            />
            <Btn label={loading ? 'Joining…' : 'Join room'} onClick={handleJoin} disabled={loading || !connected} style={{ marginTop: 8 }} />
          </Card>
        )}

        {error && <p style={styles.error}>{error}</p>}
        {!connected && <p style={styles.error}>Connecting to server…</p>}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 480 },
  tagline: { color: C.textSub, fontSize: 14, textAlign: 'center', marginBottom: 28, marginTop: 6 },
  emojiGrid: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  emojiBtn: { width: 40, height: 40, borderRadius: 10, fontSize: 20, cursor: 'pointer', transition: 'all 0.12s' },
  colorRow: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 },
  colorBtn: { width: 28, height: 28, borderRadius: '50%', border: 'none', cursor: 'pointer', transition: 'all 0.15s' },
  tabs: { display: 'flex', borderBottom: `1px solid ${C.border}`, marginBottom: 16 },
  tab: { flex: 1, padding: '10px 0', background: 'none', border: 'none', fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'color 0.15s' },
  error: { color: C.red, fontSize: 13, textAlign: 'center', marginTop: 8 },
};
