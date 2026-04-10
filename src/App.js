// src/App.js
import React, { useState, useEffect, useCallback } from 'react';
import { SocketProvider, useSocket } from './SocketContext';
import HomeScreen       from './screens/HomeScreen';
import LobbyScreen      from './screens/LobbyScreen';
import PlayingScreen    from './screens/PlayingScreen';
import DiscussionScreen from './screens/DiscussionScreen';
import VotingScreen     from './screens/VotingScreen';
import ResultsScreen    from './screens/ResultsScreen';

function Game() {
  const { socket } = useSocket();
  const [screen, setScreen] = useState('home');   // home | lobby | playing | discussion | voting | results
  const [room,   setRoom]   = useState(null);
  const [myId,   setMyId]   = useState(null);
  const [myClip, setMyClip] = useState(null);

  // Listen to room updates and navigate accordingly
  useEffect(() => {
    if (!socket) return;

    socket.on('connect', () => setMyId(socket.id));

    socket.on('room_update', (updatedRoom) => {
      setRoom(updatedRoom);
      // Auto-navigate based on phase
      if (updatedRoom.phase === 'lobby')      setScreen('lobby');
      if (updatedRoom.phase === 'playing')    setScreen('playing');
      if (updatedRoom.phase === 'discussion') setScreen('discussion');
      if (updatedRoom.phase === 'voting')     setScreen('voting');
      if (updatedRoom.phase === 'results')    setScreen('results');
    });

    socket.on('clip_assigned', ({ clip }) => {
      setMyClip(clip);
    });

    return () => {
      socket.off('room_update');
      socket.off('clip_assigned');
      socket.off('connect');
    };
  }, [socket]);

  const handleJoined = useCallback((code, name, emoji, color) => {
    setMyId(socket?.id);
    setScreen('lobby');
  }, [socket]);

  if (screen === 'home') return <HomeScreen onJoined={handleJoined} />;
  if (!room) return <Loading />;
  if (screen === 'lobby')      return <LobbyScreen      room={room} myId={myId} />;
  if (screen === 'playing')    return <PlayingScreen     room={room} myId={myId} myClip={myClip} />;
  if (screen === 'discussion') return <DiscussionScreen  room={room} myId={myId} />;
  if (screen === 'voting')     return <VotingScreen      room={room} myId={myId} />;
  if (screen === 'results')    return <ResultsScreen     room={room} myId={myId} />;
  return null;
}

function Loading() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#9896B0', fontSize: 16 }}>Loading…</p>
    </div>
  );
}

export default function App() {
  return (
    <SocketProvider>
      <Game />
    </SocketProvider>
  );
}
