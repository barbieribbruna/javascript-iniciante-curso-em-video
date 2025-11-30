function tabuada() {

    let num = document.querySelector('#txtnum')
    let tab = document.querySelector('#seltab')

    if (num.value.length == 0) {       // cumprimento da string for 0, ou seja, nada for digitado

        alert('Por favor, digite um número.')
        
    } else {

        let n = Number(num.value)
        let cont = 1
        tab.innerHTML = ''

        while (cont <= 10) {

            let item = document.createElement('option')

            item.text = `${n} x ${cont} = ${n*cont}`

            item.value = `tab${cont}`

            tab.appendChild(item)

            cont++

        }

    }

}