import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from '../dbPool.ts';
import { hexStrParaIntArray } from '../utils/conversores.ts';

interface SalaDataPacket extends RowDataPacket {
    uuid: string;
    abertura?: string;
    fechamento?: string;
    senha_derivada?: string;
    senha_salt?: string;
}

export class Sala {
    public clientes: WebSocket[];

    constructor(
        public readonly uuid: UUID,
        public readonly senha_derivada?: Uint8Array,
        public readonly senha_salt?: Uint8Array,
        public readonly abertura?: Date,
        public readonly fechamento?: Date,
    ) {}

    public adicionarCliente(socket: WebSocket) {
        this.clientes.push(socket);
    }

    public removerCliente(socket: WebSocket) {
        this.clientes = this.clientes.filter((el) => el !== socket);
    }
}

export class SalaRepository {
    public async criar(sala: Sala): Promise<boolean> {
        const possuiTodasAsPropriedades =
            'abertura' in sala && 'senha_derivada' in sala && 'senha_salt' in sala;
        if (!possuiTodasAsPropriedades) return false;
        const sql =
            'INSERT IGNORE INTO sala(id_sala, senha_derivada, senha_salt)\
                VALUE (UUID_TO_BIN(?), ?, ?)';

        const result = await transactionQuery<ResultSetHeader>(sql, [
            sala.uuid,
            tipagemDB.BINARY(sala.senha_derivada),
            tipagemDB.BINARY(sala.senha_salt),
        ]);

        return result.affectedRows > 0;
    }

    public async existe(sala: Sala): Promise<boolean> {
        interface CountDataPack extends RowDataPacket {
            n: int;
        }
        const sql = 'SELECT COUNT(*) AS n FROM sala WHERE id_sala = UUID_TO_BIN(?)';
        const existe = await normalQuery<CountDataPack[]>(sql, [sala.uuid]);

        return existe.length < 1 || existe[0].n > 1;
    }

    public async fechar(sala: Sala): Promise<boolean> {
        const sql =
            'UPDATE sala SET fechamento = CURRENT_TIMESTAMP() SET ativo = FALSE WHERE id_sala = UUID_TO_BIN(?)';
        const result = await transactionQuery<ResultSetHeader>(sql, [tipagemDB.BINARY(sala.uuid)]);
        return result.affectedRows > 0;
    }

    public async comUUID(uuid: UUID): Promise<Sala | false> {
        const sql =
            'SELECT \
                sala_id, abertura, \
                HEX(senha_derivada) AS senha_derivada,\
                HEX(senha_salt) AS senha_salt FROM sala\
                WHERE id_sala = UUID_TO_BIN(?) AND ativo = TRUE';
        const result = await normalQuery<SalaDataPacket[]>(sql, [uuid]);

        if (!result || result.length < 1) return false;

        const sala: SalaDataPacket = result[0];

        return new Sala(
            sala.sala_id,
            hexStrParaIntArray(sala.senha_derivada),
            hexStrParaIntArray(sala.senha_salt),
            new Date(sala.abertura),
        );
    }

    public async obterTodas(): Sala[] {
        const sql = 'SELECT sala_id FROM sala WHERE ativo = TRUE';
        const salas = await normalQuery<SalaDataPacket[]>(sql);
        return salas;
    }
}
