import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from './pool.ts';

interface MensagemResult extends RowDataPacket {
    conteudo: string;
    iv: string;
}

export default class Mensagem {
    private conteudo: Uint8Array;
    private iv: Int8Array;
    private sala_fk: UUID;

    constructor(conteudo: Uint8Array, iv: Uint8Array, sala_fk: UUID) {
        this.conteudo = conteudo;
        this.iv = iv;
        this.sala_fk = sala_fk;
    }

    public async guardar() {
        const sql =
            'INSERT IGNORE INTO mensagem(conteudo, sala_fk, iv) VALUE (?, UUID_TO_BIN(?), ?)';
        const result = await transactionQuery<ResultSetHeader>(sql, [
            tipagemDB.BLOB(this.conteudo),
            this.sala_fk,
            tipagemDB.BINARY(this.iv),
        ]);

        if ('error' in result) return result.error;

        return result.affectedRows > 0;
    }

    public static async obterDaSala(roomUuid: UUID) {
        const limiteMensagens = process.env.LIMITE_HISTORICO_MENSAGENS ?? 100;
        const sql: string = ```SELECT HEX(conteudo) AS conteudo, HEX(iv) AS iv FROM mensagem\
            WHERE sala_fk = UUID_TO_BIN(?)\
            LIMIT ${limiteMensagens} ORDER BY id_msg ASC```;
        const mensagens = await normalQuery<MensagemResult[]>(sql, [roomUuid]);

        if ('error' in mensagens) return mensagens.error;

        return mensagens;
    }

    public static async apagarDaSala(uuid: UUID): boolean {
        const sql = 'DELETE FROM mensagem WHERE sala_fk = UUID_TO_BIN(?)';
        const sucesso = await transactionQuery<ResultSetHeader>(sql, [uuid]);

        if ('error' in sucesso) return sucesso.error;

        return sucesso.affectedRows > 0;
    }
}
