import { createServer, type Server } from 'node:http';
import app from './app.ts';
import abrirSocket from './socket.ts';

const server: Server = createServer(app);
abrirSocket(server);

const PORT: number = Number.parseInt(process.env.SERVER_PORT ?? '8080', 10);
const HOST: string = process.env.SERVER_HOST ?? 'localhost';
server.listen(PORT, HOST, () => {
    console.log(`Server rodando em http://${HOST}:${PORT}`);
});
