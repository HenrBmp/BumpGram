import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from '../dbPool.ts';
import { hexStrParaIntArray } from '../utils/conversores.ts';

interface MensagemDataPacket extends RowDataPacket {
    conteudo: string;
    iv: string;
    sala_fk?: string;
}

export class Mensagem {
    constructor(
        public readonly conteudo: Uint8Array,
        public readonly iv: Uint8Array,
        public readonly sala_fk: UUID,
    ) {}
}

export class MensagemRepository {
    public async guardar(mensagem: Mensagem) {
        const sql =
            'INSERT IGNORE INTO mensagem(conteudo, sala_fk, iv) VALUE (?, UUID_TO_BIN(?), ?)';
        const result = await transactionQuery<ResultSetHeader>(sql, [
            tipagemDB.BLOB(mensagem.conteudo),
            mensagem.sala_fk,
            tipagemDB.BINARY(mensagem.iv),
        ]);
        return result.affectedRows > 0;
    }

    public static async obterDaSala(salaUuid: UUID): Mensagem[] {
        const limiteMensagens = Number.parseInt(
            process.env.LIMITE_HISTORICO_MENSAGENS ?? '100',
            10,
        );
        const sql = `SELECT HEX(conteudo) AS conteudo, HEX(iv) AS iv FROM mensagem\
                WHERE sala_fk = UUID_TO_BIN(?)\
                LIMIT ${limiteMensagens} ORDER BY id_msg ASC`;

        const mensagensRaw = await normalQuery<MensagemDataPacket[]>(sql, [salaUuid]);
        const mensagemTypedArray = mensagensRaw.map(
            (msg) => new Mensagem(hexStrParaIntArray(msg.conteudo), hexStrParaIntArray(msg.iv)),
        );
        return mensagemTypedArray;
    }

    public static async apagarDaSala(uuid: UUID): boolean {
        const sql = 'DELETE FROM mensagem WHERE sala_fk = UUID_TO_BIN(?)';
        const sucesso = await transactionQuery<ResultSetHeader>(sql, [uuid]);
        return sucesso.affectedRows > 0;
    }
}
