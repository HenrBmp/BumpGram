import { EOL } from 'node:os';
import { resolve } from 'node:path';
import { fs, vol } from 'memfs';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

vi.mock(import('node:fs'), async () => (await import('memfs')).fs);
vi.mock(import('node:fs/promises'), async () => (await import('memfs')).fs.promises);
const tempoCongelado = '2026-12-22T15:31:53.368Z';

describe('Criação de logs', () => {
    beforeEach(() => {
        vi.stubEnv('PASTA_LOGS', resolve('/logs'));
        vi.useFakeTimers();
        vi.setSystemTime(tempoCongelado);
        vol.reset();
    });

    afterEach(() => {
        vi.resetModules();
        vi.unstubAllEnvs();
        vi.useRealTimers();
    });

    test('registra entrada de usuario com sucesso', async () => {
        const logger = await import('./logger.ts');

        const usuario = '2cad4fb5-bc42-4933-96f5-f5985ad385d2';
        const sala = '3df21a12-dcbd-476b-b625-dae12b50afc1';
        const saidaExperada = `2026-12-22, 15:31:53.368 GMT - Usuario ${usuario} entrou na sala ${sala}.${EOL}`;

        await logger.registrarEntradaUsuario(usuario, sala);

        const conteudo = fs.readFileSync(resolve(process.env.PASTA_LOGS, 'info.log'), {
            encoding: 'utf8',
        });
        expect(conteudo.toString()).toBe(saidaExperada);
    });
});
