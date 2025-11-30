function soma(n1 = 0, n2 = 0) {         // se o valor de n1 ou n2 não for passado, considera o 0
    return n1 + n2
}

let resultado = soma(2, 5)
console.log(resultado)

resultado = soma(2)                     // n2 não tem valor, então considera como 0
console.log(resultado)