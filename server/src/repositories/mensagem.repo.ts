import type { UUID } from 'node:crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { normalQuery, tipagemDB, transactionQuery } from '../dbPool.ts';

interface MensagemResult extends RowDataPacket {
    conteudo: string;
    iv: string;
}

export default class Mensagem {
    private conteudo: Uint8Array;
    private iv: Uint8Array;
    private sala_fk: UUID;

    constructor(conteudo: Uint8Array, iv: Uint8Array, sala_fk: UUID) {
        this.conteudo = conteudo;
        this.iv = iv;
        this.sala_fk = sala_fk;
    }

    public async guardar() {
        const sql =
            'INSERT IGNORE INTO mensagem(conteudo, sala_fk, iv) VALUE (?, UUID_TO_BIN(?), ?)';
        try {
            const result = await transactionQuery<ResultSetHeader>(sql, [
                tipagemDB.BLOB(this.conteudo),
                this.sala_fk,
                tipagemDB.BINARY(this.iv),
            ]);
            return result.affectedRows > 0;
        } catch (err) {}
    }

    public static async obterDaSala(roomUuid: UUID) {
        const limiteMensagens = Number.parseInt(
            process.env.LIMITE_HISTORICO_MENSAGENS ?? '100',
            10,
        );
        const sql = `SELECT HEX(conteudo) AS conteudo, HEX(iv) AS iv FROM mensagem\
                WHERE sala_fk = UUID_TO_BIN(?)\
                LIMIT ${limiteMensagens} ORDER BY id_msg ASC`;

        try {
            const mensagens = await normalQuery<MensagemResult[]>(sql, [roomUuid]);
            return mensagens;
        } catch (err) {}
    }

    public static async apagarDaSala(uuid: UUID): boolean {
        const sql = 'DELETE FROM mensagem WHERE sala_fk = UUID_TO_BIN(?)';
        try {
            const sucesso = await transactionQuery<ResultSetHeader>(sql, [uuid]);
            return sucesso.affectedRows > 0;
        } catch (err) {}
    }
}
