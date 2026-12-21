import type { NextFunction, Request, Response } from 'express';
import { afterAll, describe, expect, test, vi } from 'vitest';
import { abrirToken } from '../services/jwt.ts';
import { testarAutenticacao } from './autenticacao.ts';

vi.mock(import('../services/jwt.ts'), async () => ({
    abrirToken: vi.fn(),
}));

describe('Autenticacao das requisicoes', () => {
    afterAll(() => {
        vi.mocked(abrirToken).mockClear();
    });

    test('Aceita token valido', () => {
        vi.mocked(abrirToken).mockReturnValue({
            r: '00000000-0000-0000-0000-000000000000',
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000 + 15 * 60),
        });

        const req: Request = {
            cookies: {
                jwt: 'tokenvalido',
            },
        };
        const res: Response = {};
        const nextFun: NextFunction = vi.fn();

        testarAutenticacao(req, res, nextFun);

        expect(nextFun).calledOnce();
    });

    test('Recusa token expirado', () => {
        vi.mocked(abrirToken).mockReturnValue({
            r: '00000000-0000-0000-0000-000000000000',
            iat: Math.floor(Date.now() / 1000 - 2),
            exp: Math.floor(Date.now() / 1000 - 1),
        });

        const req: Request = {
            cookies: {
                jwt: 'tokeninvalido',
            },
        };
        const res: Response = {
            sendStatus: vi.fn(),
        };
        const nextFun: NextFunction = vi.fn();

        testarAutenticacao(req, res, nextFun);

        expect(res.sendStatus).toHaveBeenCalledExactlyOnceWith(401);
    });

    test('Recusa payload sem uuid', () => {
        vi.mocked(abrirToken).mockReturnValue({
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000 + 15 * 60),
        });

        const req: Request = {
            cookies: {
                jwt: 'tokeninvalido',
            },
        };
        const res: Response = {
            sendStatus: vi.fn(),
        };
        const nextFun: NextFunction = vi.fn();

        testarAutenticacao(req, res, nextFun);

        expect(res.sendStatus).toHaveBeenCalledExactlyOnceWith(401);
    });

    test('Recusa token ausente', () => {
        const req: Request = {
            cookies: {},
        };
        const res: Response = {
            sendStatus: vi.fn(),
        };
        const nextFun: NextFunction = vi.fn();

        testarAutenticacao(req, res, nextFun);

        expect(res.sendStatus).toHaveBeenCalledExactlyOnceWith(401);
    });
});
