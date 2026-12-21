import type { UUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { type FileHandle, open } from 'node:fs/promises';
import { EOL } from 'node:os';
import { normalize, resolve } from 'node:path';

const pastaLog = normalize(process.env.PASTA_LOGS ?? './logs/');
const info = resolve(pastaLog, 'info.log');
const erro = resolve(pastaLog, 'erro.log');

// Antes de criar o arquivo, garanta que a pasta exista
if (!existsSync(pastaLog)) mkdirSync(pastaLog, { recursive: true });

const infoDescriptor = await open(info, 'a');
const errorDescriptor = await open(erro, 'a');

function obterMomentoFormatado() {
    return new Date()
        .toISOString()
        .replace('T', ', ')
        .replace(/[a-zA-Z]/, '');
}

function escrever(content: string, local: FileHandle) {
    const contentBuffer = new TextEncoder().encode(`${content}${EOL}`);
    return local.write(contentBuffer);
}

export async function registrarEntradaUsuario(usuarioUUID: UUID, salaUUID: UUID): void {
    await escrever(
        `${obterMomentoFormatado()} - Usuario ${usuarioUUID} entrou na sala ${salaUUID}.`,
        infoDescriptor,
    );
}

export async function registrarSaidaUsuario(usuarioUUID: UUID, salaUUID: UUID): void {
    await escrever(
        `${obterMomentoFormatado()} - Usuario ${usuarioUUID} saiu da sala ${salaUUID}.`,
        infoDescriptor,
    );
}

export async function registrarCriacaoSala(uuid: UUID): void {
    await escrever(`${obterMomentoFormatado()} - Sala ${uuid} foi criada.`, infoDescriptor);
}

export async function registrarFechamenteSala(uuid: UUID): void {
    await escrever(`${obterMomentoFormatado()} - Sala ${uuid} foi fechada.`, infoDescriptor);
}

export async function registrarErro(error: Error): void {
    await escrever(
        `${obterMomentoFormatado()} - ${error.stack ?? '(Impossivel obter o stack)'} - Erro: ${error.message}`,
        errorDescriptor,
    );
}
