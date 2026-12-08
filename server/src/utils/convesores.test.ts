import { describe, expect, test } from 'vitest';
import { hexStrParaIntArray, parseCookie } from './conversores.ts';

describe('Testando módulo de conversões', () => {
    describe('Testando parseCookie', () => {
        test('Obtem cookie com sucesso', () => {
            expect(parseCookie('foo=bar; bar=foo; r=somethingimportant=-.')).toEqual({
                foo: 'bar',
                bar: 'foo',
                r: 'somethingimportant=-.',
            });
        });

        test('Rejeita cookie inválido', () => {
            expect(parseCookie('=thisisnotacookie; foo')).toEqual({});
        });
    });

    describe('Testando hexStrParaIntArray', () => {
        test('Converte corretamente', () => {
            const hex = '666f6f2e626172';
            expect(hexStrParaIntArray(hex)).toEqual(
                Uint8Array.from([102, 111, 111, 46, 98, 97, 114]),
            );
        });

        test('Entrega um array vazio se a entrada for invalida', () => {
            expect(hexStrParaIntArray('...././-..-/../-./...-/.-/.-../../-../---')).toEqual(
                new Uint8Array(),
            );
        });
    });
});
