
/*

-- Exemplo de condição composta

var idade = 22

if (idade < 18) {
    console.log('Menor de idade')
} else {
    console.log('Maior de idade.')
}
*/

// Exemplo de condição aninhada

var idade = 20

if (idade < 16) {

    console.log(`Você tem ${idade} anos e não vota.`)

} else if (idade >= 16 && idade < 18 || idade > 65) {

    console.log(`Você tem ${idade} anos e seu voto é facultativo.`)

} else {

    console.log(`Você tem ${idade} anos e seu voto é obrigatório.`)

}