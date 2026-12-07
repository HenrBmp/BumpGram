import { createSecretKey, type KeyObject, randomBytes } from 'node:crypto';

let chave: KeyObject;
export function obterSegredoJwt() {
    if (!chave) {
        chave = createSecretKey(randomBytes(32));
    }
    return chave;
}
