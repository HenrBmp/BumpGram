import type { NextFunction, Request, Response } from 'express';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';
import { abrirToken } from '../services/jwt.ts';
import StatusHttp from '../utils/HttpStatus.ts';

interface ReqCookie {
    jwt?: string;
}

export function testarAutenticacao(req: Request, res: Response, next: NextFunction) {
    const token = (req.cookies as ReqCookie)?.jwt;

    try {
        if (token && 'r' in abrirToken(token)) {
            next();
            return;
        }
    } catch (error) {
        if (!(error instanceof TokenExpiredError) && !(error instanceof JsonWebTokenError)) {
            throw error;
        }
    }
    res.sendStatus(StatusHttp.NAO_AUTORIZADO);
}
