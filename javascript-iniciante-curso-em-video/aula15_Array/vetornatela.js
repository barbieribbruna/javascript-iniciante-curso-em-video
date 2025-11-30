let vetor = [8, 1, 7, 4, 2, 9]

console.log(vetor)

/*
for (let i = 0; i < vetor.length; i++) {
    console.log(`A posição ${i} tem o valor ${vetor[i]}`)
}*/

for (let i in vetor) {
    console.log(`A posição ${i} tem o valor ${vetor[i]}`)
}

