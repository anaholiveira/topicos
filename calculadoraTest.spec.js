const {test, it, expect, describe} = require('@jest/globals');
const {soma, subtracao, divisao, multiplicacao} = require('./calculadora.js');

describe("Teste de calculadora com valor natural", () => {
    //Comportamento esperado, espera-se que ao passar 10 e 20 para a função soma retorne
    test("Deve retornar a soma de dois valores", () => {{
        const esperado = 30;
        const retornado = soma(10,20);
        expect(retornado).toBe(esperado);
    }});

    //Comportamento esperado, espera-se que ao passar 20 e 10 para a função subtração retorne
    test("Deve retornar a subtração de dois valores", () => {{
        const esperado = 10;
        const retornado = subtracao(20,10);
        expect(retornado).toBe(esperado);
    }});

    it("Deve retornar a multiplicação de dois valores", () => {
        const esperado = 10;
        const retornado = multiplicacao(2,5);
        expect(retornado).toBe(esperado);
    });

    it("Deve retornar a divisão de dois valores", () => {
        const esperado = 5;
        const retornado = divisao(10,2);
        expect(retornado).toBe(esperado);
    });

    test("Deve retornar erro ao realizar divisao por 0", () =>{
        expect(() => divisao(10,0).toThrow("Divisor Inválido"));
    });
});

describe("Teste da calculadora com valor negativo", () => {
    it("Deve retornar a soma de dois valores", () => {
        const esperado = 10;
        const retornado = soma(-10,20);
        expect(retornado).toBe(esperado);
    });

    it("Deve retornar a subtração de dois valores", () => {
        const esperado = -30;
        const retornado = subtracao(-10,-20);
        expect(retornado).toBe(esperado);
    });

    it("Deve retornar a multiplicação de dois valores", () => {
        const esperado = 10;
        const retornado = multiplicacao(-2,-5);
        expect(retornado).toBe(esperado);
    });

    it("Deve retornar a divisão de dois valores", () => {
        const esperado = 5;
        const retornado = divisao(-10,-2);
        expect(retornado).toBe(esperado);
    });
});
