import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from './pool.ts';

interface SalaResult<T = string | Uint8Array> extends RowDataPacket {
    uuid: UUID;
    abertura: T;
    fechamento?: T;
    senha_derivada: T;
    senha_salt: T;
    chave_cripto_salt: T;
}

export default class Sala {
    private uuid: UUID;
    private senha_derivada: Uint8Array;
    private senha_salt: Uint8Array;
    private chave_cripto_salt: Uint8Array;

    constructor(
        uuid: UUID,
        senha_derivada: Uint8Array,
        senha_salt: Uint8Array,
        chave_cripto_salt: Uint8Array,
    ) {
        this.uuid = uuid;
        this.senha_derivada = senha_derivada;
        this.senha_salt = senha_salt;
        this.chave_cripto_salt = chave_cripto_salt;
    }

    public async criar(): Promise<boolean> {
        const sql =
            'INSERT IGNORE INTO sala(id_sala, senha_derivada, senha_salt, chave_cripto_salt)\
                VALUE (UUID_TO_BIN(?), ?, ?, ?)';
        try {
            const result = await transactionQuery<ResultSetHeader>(sql, [
                this.uuid,
                tipagemDB.BINARY(this.senha_derivada),
                tipagemDB.BINARY(this.senha_salt),
                tipagemDB.BINARY(this.chave_cripto_salt),
            ]);

            return result.affectedRows > 0;
        } catch (err) {}
    }

    public async fechar(): Promise<boolean> {
        const sql =
            'UPDATE sala SET fechamento = CURRENT_TIMESTAMP() WHERE id_sala = UUID_TO_BIN(?)';
        try {
            const result = await transactionQuery<ResultSetHeader>(sql, [
                tipagemDB.BINARY(this.uuid),
            ]);
            return result.affectedRows > 0;
        } catch (err) {}
    }

    public static async comUUID(uuid: UUID): Promise<Sala | false> {
        const sql =
            'SELECT \
                abertura, fechamento, \
                HEX(senha_derivada) AS senha_derivada,\
                HEX(senha_salt) AS senha_salt,\
                HEX(chave_cripto_salt) AS chave_cripto_salt FROM sala\
                WHERE id_sala = UUID_TO_BIN()';
        try {
            const salaOuErro = await normalQuery<SalaResult<string>[]>(sql, [uuid]);

            const sala: SalaResult = salaOuErro[0];
            const salaHexParaArrayTipado = (() => {
                const tmp: SalaResult<Uint8Array> = {};
                for (const key in sala) {
                    if (key === 'uuid') continue;

                    const bytesEmHex = sala[key].match(/[0-9A-Fa-f]{2}/);
                    tmp[key] = Uint8Array.from(bytesEmHex);
                }
                return tmp;
            })();

            return new Sala(
                uuid,
                salaHexParaArrayTipado.senha_derivada,
                salaHexParaArrayTipado.senha_salt,
                salaHexParaArrayTipado.chave_cripto_salt,
            );
        } catch (err) {}
    }
}
