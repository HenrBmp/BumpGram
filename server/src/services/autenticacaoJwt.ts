import { createSecretKey, type KeyObject, randomBytes, type UUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

const segredoJwt: KeyObject = createSecretKey(randomBytes(32));

function gerarToken(uuid: UUID, expEmSegundos: number): string {
    const cargaUtil: TokenAcesso = {
        r: uuid,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000 + expEmSegundos),
    };

    const token: string = jwt.sign(cargaUtil, segredoJwt);
    return token;
}

export interface TokenAcesso extends jwt.JwtPayload {
    r?: UUID;
}

export function gerarTokenDeAcesso(uuid: UUID): string {
    return gerarToken(uuid, 15 * 60);
}

export function gerarTokenDeRefresh(uuid: UUID): string {
    return gerarToken(uuid, 7 * 24 * 60 * 60);
}

export function verificarToken(token: string) {
    const cargarUtilObj = jwt.verify(token, segredoJwt) as TokenAcesso;
    return cargarUtilObj;
}
