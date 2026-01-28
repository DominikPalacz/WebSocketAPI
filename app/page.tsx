'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [messages, setMessages] = useState<string[]>([]);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [inputMsg, setInputMsg] = useState('');

  useEffect(() => {
    // 3001 ( server.js)
    const ws = new WebSocket('ws://localhost:3001');

    ws.onopen = () => {
      console.log('Połączono z WS');
      setMessages((prev) => [...prev, 'System: Połączono z serwerem']);
    };

    ws.onmessage = (event) => {
      setMessages((prev) => [...prev, `Otrzymano: ${event.data}`]);
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, []);

  const sendMessage = () => {
    if (socket && inputMsg) {
      socket.send(inputMsg);
      setInputMsg('');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>WebSocket w Next.js</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          placeholder="Wpisz wiadomość..."
          style={{ padding: '10px', marginRight: '10px', color: 'black' }}
        />
        <button onClick={sendMessage} style={{ padding: '10px' }}>
          Wyślij
        </button>
      </div>

      <div style={{ border: '1px solid #ccc', padding: '10px', minHeight: '200px' }}>
        <h3>Log wiadomości:</h3>
        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>
    </div>
  );
}