import { randomUUID, type UUID } from 'node:crypto';
import type { IncomingMessage, Server } from 'node:http';
import { type RawData, type WebSocket, WebSocketServer } from 'ws';
import type Cliente from './repositories/cliente.repo.ts';
import type Sala from './repositories/sala.repo.ts';
import { parseCookie } from './utils/conversores.ts';

export default function abrirSocket(
    server: Server,
): WebSocket<typeof WebSocket, typeof IncomingMessage> {
    const socketServer = new WebSocketServer({ server });
    const clients = new Map<UUID, Cliente>();
    const salas = new Map<UUID, Sala>();

    socketServer.on('connection', (socket: WebSocket, req: IncomingMessage) => {
        const IDUsuario = randomUUID();
        const cookies = parseCookie(req.headers.cookie ?? '');

        socket.on('message', (data: RawData, isBinary: boolean) => {});
        socket.on('close', () => {
            clients.delete(IDUsuario);
        });
    });

    return socketServer;
}
