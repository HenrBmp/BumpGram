import type { Server } from 'node:http';
import { type WebSocket, WebSocketServer } from 'ws';
import { socketController } from './controllers/socket.ts';

export default function abrirSocket(server: Server): WebSocket {
    const socketServer = new WebSocketServer({ server });

    socketServer.on('connection', (socket: WebSocket) => {
        for (const nomeController in socketController) {
            socket.on(nomeController, socketController[nomeController]);
        }
    });

    return socketServer;
}
