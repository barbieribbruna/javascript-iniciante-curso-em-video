function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var formAno = document.querySelector('#txtano')
    var resultado = document.querySelector('#resultado')

    if (formAno.value.length == 0 || formAno.value > ano) {

        alert('[ERRO] Verifique os dados e tente novamente!')

    } else {

        var checkSexo = document.querySelectorAll('input[name="radsex"]')
        var idade = ano - Number(formAno.value)
        //resultado.innerHTML = `Idade calculada: ${idade}`
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (checkSexo[0].checked) {

            genero = 'masculino'

            if (idade >= 0 && idade < 10) {

                // criança
                img.setAttribute('src', 'bebe-m.png')

            } else if (idade >= 10 && idade < 21) {

                // jovem
                img.setAttribute('src', 'jovem-m.png')

            } else if (idade >= 21 && idade < 50) {

                // adulto
                img.setAttribute('src', 'adulto-m.png')                

            } else {

                // idoso
                img.setAttribute('src', 'idoso-m.png')

            }

        } else if (checkSexo[1].checked) {

            genero = 'feminino'

            if (idade >= 0 && idade < 10) {

                // criança
                img.setAttribute('src', 'bebe-f.png')

            } else if (idade >= 10 && idade < 21) {

                // jovem
                img.setAttribute('src', 'jovem-f.png')

            } else if (idade >= 21 && idade < 50) {

                // adulto
                img.setAttribute('src', 'adulto-f.png')                

            } else {

                // idoso
                img.setAttribute('src', 'idoso-f.png')

            }
        }

        resultado.style.textAlign = 'center'
        resultado.innerHTML = `Detectamos o gênero ${genero} com ${idade} anos.`
        resultado.appendChild(img)

    }

}