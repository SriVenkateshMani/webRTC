# WebRTC P2P Video Streaming

A real-time peer-to-peer video streaming application built using native WebRTC APIs and a custom WebSocket signaling server.

## Tech Stack

- React, TypeScript, Vite
- Node.js, WebSocket (ws)
- WebRTC

## Features

- Real-time peer-to-peer video streaming
- Custom WebSocket signaling server
- SDP offer/answer negotiation
- ICE candidate exchange
- Media capture and track transmission

## Getting Started

Backend:

```bash
cd backend
npm install
npx tsc -b
node dist/index.js
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Open `/receiver` and `/sender` in separate browser tabs and click **Send Video**.

## Architecture

The signaling server handles connection negotiation, while WebRTC enables direct media transmission between peers without routing video through the application backend.
