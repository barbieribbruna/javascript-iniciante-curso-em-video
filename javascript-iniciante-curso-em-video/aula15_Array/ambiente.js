
let num = [5, 8, 2, 9, 3]

console.log(num)

console.log(`O primeiro valor do vetor é ${num[0]}`)

num.push(7)
console.log(`Valor 7 acrescido ao final do vetor: [${num}]`)

num.sort()
console.log(`Vetor com valores ordenados: [${num}]`)

num.length
console.log(`O vetor tem ${num.length} posições`)

/*
num[3] = 6
    console.log(`Valor 6 acrescido ao índice 3 do vetor: [${num}]`)
*/

i = num.indexOf(8)
if (i == -1) {
    console.log('O valor não foi encontrado!')
} else {
    console.log(`O valor está na posição ${i}`)
}




