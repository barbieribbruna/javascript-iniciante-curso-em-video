function fatorial(n) {

    let fatorial = 1

    for (let i = n; i > 1; i--) {
        fatorial *= i
    }
    return fatorial
}

let resultado = fatorial(5)
console.log(resultado)

// 5! = 5 x 4 x 3 x 2 x 1 = 120