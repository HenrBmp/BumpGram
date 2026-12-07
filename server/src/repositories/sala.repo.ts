import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from '../dbPool.ts';
import { hexStrParaIntArray } from '../utils/conversores.ts';

/**
 * Representa um dado binário em uma string hexadecimal ou Uint8Array.
 *
 * Fornece flexibilidade para a interface SalaResult.
 */
interface Bytes extends string, Uint8Array {}
interface SalaResult<T extends Bytes> extends RowDataPacket {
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
        } catch (err) {
            return false;
        }
    }

    public async fechar(): Promise<boolean> {
        const sql =
            'UPDATE sala SET fechamento = CURRENT_TIMESTAMP() WHERE id_sala = UUID_TO_BIN(?)';
        try {
            const result = await transactionQuery<ResultSetHeader>(sql, [
                tipagemDB.BINARY(this.uuid),
            ]);
            return result.affectedRows > 0;
        } catch (err) {
            return false;
        }
    }

    public static async comUUID(uuid: UUID): Promise<Sala | false> {
        const sql =
            'SELECT \
                abertura, fechamento, \
                HEX(senha_derivada) AS senha_derivada,\
                HEX(senha_salt) AS senha_salt,\
                HEX(chave_cripto_salt) AS chave_cripto_salt FROM sala\
                WHERE id_sala = UUID_TO_BIN(?)';
        try {
            const result = await normalQuery<SalaResult<string>[]>(sql, [uuid]);

            if (result.length !== 0) return false;

            const sala = result[0];

            return new Sala(
                uuid,
                hexStrParaIntArray(sala.senha_derivada),
                hexStrParaIntArray(sala.senha_salt),
                hexStrParaIntArray(sala.chave_cripto_salt),
            );
        } catch (err) {
            return false;
        }
    }
}
