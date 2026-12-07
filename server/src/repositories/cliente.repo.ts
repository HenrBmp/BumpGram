import type { UUID } from 'node:crypto';

export default class Cliente {
    public id: UUID;
    public sala: UUID;

    constructor(uuid: UUID, sala: UUID) {
        this.id = uuid;
        this.sala = sala;
    }
}
