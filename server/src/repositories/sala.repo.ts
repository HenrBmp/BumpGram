import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from '../dbPool.ts';
import { hexStrParaIntArray } from '../utils/conversores.ts';

interface SalaDataPacket extends RowDataPacket {
    uuid: string;
    abertura: string;
    fechamento?: string;
    senha_derivada?: string;
    senha_salt?: string;
    chave_cripto_salt?: string;
}

export class Sala {
    public uuid: UUID;
    public abertura?: Date;
    public fechamento?: Date;
    public senha_derivada?: Uint8Array;
    public senha_salt?: Uint8Array;
    public chave_cripto_salt?: Uint8Array;
    public clientes: WebSocket[];

    constructor(
        uuid: UUID,
        senha_derivada?: Uint8Array,
        senha_salt?: Uint8Array,
        chave_cripto_salt?: Uint8Array,
        abertura?: Date,
        fechamento?: Date,
    ) {
        this.uuid = uuid;
        this.abertura = abertura;
        this.fechamento = fechamento;
        this.senha_derivada = senha_derivada;
        this.senha_salt = senha_salt;
        this.chave_cripto_salt = chave_cripto_salt;
    }

    public getCliente(uuid: UUID);
}

export class SalaRepository {
    public async criar(sala: Sala): Promise<boolean> {
        const sql =
            'INSERT IGNORE INTO sala(id_sala, senha_derivada, senha_salt, chave_cripto_salt)\
                VALUE (UUID_TO_BIN(?), ?, ?, ?)';

        const result = await transactionQuery<ResultSetHeader>(sql, [
            sala.uuid,
            tipagemDB.BINARY(sala.senha_derivada),
            tipagemDB.BINARY(sala.senha_salt),
            tipagemDB.BINARY(sala.chave_cripto_salt),
        ]);

        return result.affectedRows > 0;
    }

    public async fechar(sala: Sala): Promise<boolean> {
        const sql =
            'UPDATE sala SET fechamento = CURRENT_TIMESTAMP() WHERE id_sala = UUID_TO_BIN(?)';
        const result = await transactionQuery<ResultSetHeader>(sql, [tipagemDB.BINARY(sala.uuid)]);
        return result.affectedRows > 0;
    }

    public async comUUID(uuid: UUID): Promise<Sala | false> {
        const sql =
            'SELECT \
                sala_id, abertura, fechamento, \
                HEX(senha_derivada) AS senha_derivada,\
                HEX(senha_salt) AS senha_salt,\
                HEX(chave_cripto_salt) AS chave_cripto_salt FROM sala\
                WHERE id_sala = UUID_TO_BIN(?)';
        const result = await normalQuery<SalaDataPacket[]>(sql, [uuid]);

        if (result.length === 0) return false;

        const sala = result[0];

        return new Sala(
            sala.uuid,
            hexStrParaIntArray(sala.senha_derivada),
            hexStrParaIntArray(sala.senha_salt),
            hexStrParaIntArray(sala.chave_cripto_salt),
        );
    }
}
