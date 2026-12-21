import { createSecretKey, type KeyObject, randomBytes, type UUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

const segredoJwt: KeyObject = createSecretKey(randomBytes(32));

export interface TokenAcesso extends jwt.JwtPayload {
    r?: UUID;
}

export function gerarToken(uuid: UUID): string {
    const cargaUtil: TokenAcesso = {
        r: uuid,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000 + 24 * 60 * 60),
    };

    const token: string = jwt.sign(cargaUtil, segredoJwt);
    return token;
}

export function abrirToken(token: string) {
    const cargarUtilObj = jwt.verify(token, segredoJwt) as TokenAcesso;
    return cargarUtilObj;
}
