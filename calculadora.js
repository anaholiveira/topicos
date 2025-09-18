const soma = (a, b) => a + b;

const subtracao = (a, b) => {
    if(b < 0 ){
        return a + b
    }
    return a - b
}

const multiplicacao = (a, b) => a * b;

const divisao = (dividendo, divisor) => {
    if(divisor == 0) {
        throw new Error ("Divisor inválido")
    }
    return dividendo / divisor
}

//faça a multiplicação e subtração
module.exports = {
    soma,
    subtracao,
    divisao,
    multiplicacao
}