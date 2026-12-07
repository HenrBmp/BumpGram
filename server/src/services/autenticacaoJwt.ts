import { createSecretKey, type KeyObject, randomBytes, type UUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

let chave: KeyObject;

function obterSegredoJwt() {
    if (!chave) {
        chave = createSecretKey(randomBytes(32));
    }
    return chave;
}

function gerarToken(uuid: UUID, expEmSegundos: number): string {
    const cargaUtil: TokenAcesso = {
        r: uuid,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000 + expEmSegundos),
    };
    const segredo: KeyObject = obterSegredoJwt();

    const token: string = jwt.sign(cargaUtil, segredo);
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
    const segredo: KeyObject = obterSegredoJwt();

    const cargarUtilObj = jwt.verify(token, segredo) as TokenAcesso;
    return cargarUtilObj;
}
