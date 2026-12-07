import { describe } from 'node:test';
import jwt from 'jsonwebtoken';
import { afterAll, assert, beforeAll, expect, test, vi } from 'vitest';
import * as config from '../config.ts';
import * as auth from './autenticacaoJwt.ts';

vi.mock(import('node:crypto'), async (original) => {
    const actual = await original();
    return {
        ...actual,
        randomBytes: vi.fn().mockReturnValue(Buffer.from('sookShfQcLKNvCVhUlSAhicqas4gepGH')),
    };
});
const r = '208f8946-ebe9-4552-b60a-6caaf7651ad7';
const nowFalso = Date.now();
const spyObterSegredo = vi.spyOn(config, 'obterSegredoJwt');
const spySign = vi.spyOn(jwt, 'sign');
const spyVerify = vi.spyOn(jwt, 'verify');

describe('Autenticacao JWT', () => {
    beforeAll(() => {
        vi.useFakeTimers();
    });

    afterAll(() => {
        vi.useRealTimers();
    });

    test('cria e verifica token de acesso com sucesso', () => {
        vi.setSystemTime(nowFalso);

        const token = auth.gerarTokenDeAcesso(r);

        expect(auth.verificarToken(token)).toEqual({
            r,
            iat: Math.floor(nowFalso / 1000),
            exp: Math.floor(nowFalso / 1000 + 15 * 60),
        });

        expect(spyObterSegredo).toHaveBeenCalledTimes(2);
        expect(spySign).toHaveBeenCalledTimes(1);
        expect(spyVerify).toHaveBeenCalledTimes(1);
    });

    test('cria e verifica token de acesso expirado', () => {
        vi.setSystemTime(nowFalso);
        const token = auth.gerarTokenDeAcesso(r);

        vi.setSystemTime(nowFalso + 15 * 60 * 1000 + 1);
        assert.throws(() => auth.verificarToken(token), jwt.TokenExpiredError);

        expect(spyObterSegredo).toHaveBeenCalledTimes(2);
        expect(spySign).toHaveBeenCalledTimes(1);
        expect(spyVerify).toHaveBeenCalledTimes(1);
    });
});
