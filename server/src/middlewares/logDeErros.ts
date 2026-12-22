import type { NextFunction, Request, Response } from 'express';
import { registrarErro as log } from '../services/logger.ts';
import HttpStatus from '../utils/HttpStatus.ts';

export async function registrarErrosNaoCapturados(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    log(error).then(() => {
        res.sendStatus(HttpStatus.ERRO_INTERNO_DO_SERVIDOR);
    });
}
