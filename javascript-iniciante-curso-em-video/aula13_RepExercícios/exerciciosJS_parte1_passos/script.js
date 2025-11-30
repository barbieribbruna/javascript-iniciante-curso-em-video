function contar() {

    let start = document.querySelector('#txtinicio')
    let end = document.querySelector('#txtfim')
    let step = document.querySelector('#txtpasso')
    let resultado = document.querySelector('#resultado')

    let mensagem = ''   // guarda os campos que faltam

    if (start.value.length == '') {
        mensagem += 'Início\n'
    }

    if (end.value.length == '') {
        mensagem += 'Fim\n'
    }

    if (step.value.length == '') {
        mensagem += 'Passo\n'
    }

    if (start.value.length == '' || end.value.length == '' || step.value.length == '') {
        resultado.innerHTML = 'Impossível contar.'
        alert(`Falta(m) dado(s). Digite um valor para:\n ${mensagem}`)
        
    } else {
        resultado.innerHTML = 'Contador: <br>'

        let x = Number(start.value)
        let y = Number(end.value)
        let z = Number(step.value)
        
        if (z <= 0) {
            alert('Passo inválido. Recalculando valor para Passo = 1 ...')
            z = 1
        }

        if (x < y) {

            // contagem crescente

            for (let cont = x; cont <= y; cont += z) {
                resultado.innerHTML += `${cont} \u{1F449}`
            }

        } else {

            // contagem decrescente

            for (let cont = x; cont >= y; cont -= z) {
                resultado.innerHTML += `${cont} \u{1F449}`
            }
        }
        resultado.innerHTML += `\u{1F3C1}`
    }

}