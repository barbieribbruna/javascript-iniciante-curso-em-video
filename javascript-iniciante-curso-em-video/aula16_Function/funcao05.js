// FATORIAL RECURSIVA

function fatorial(n) {

    if (n == 1) {

        return 1

    } else {

        return n * fatorial(n - 1)

    }

}

let resultado = fatorial(5)
console.log(resultado)

/*

Fatorial recursiva é uma função que calcula o fatorial chamando a si mesma até atingir o caso base

5! = 5 x 4 x 3 x 2 x 1
5! = 5 x 4!

n! = n x (n - 1)!

1! = 1

*/

