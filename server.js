const WebSocket = require('ws');

// serwer 3001 vs 3000  Next.js
const wss = new WebSocket.Server({ port: 3001 });

console.log('Serwer WebSocket działa na porcie 3001');

wss.on('connection', (ws) => {
  console.log('Nowy klient połączony!');

  ws.on('message', (message) => {
    console.log('Otrzymano:', message.toString());
    
    // Broadcasting
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`Serwer mówi: ${message.toString()}`);
      }
    });
  });

  ws.send('Witaj! Połączono z serwerem WebSocket.');
});