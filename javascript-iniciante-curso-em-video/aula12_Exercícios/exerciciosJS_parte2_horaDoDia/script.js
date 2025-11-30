function carregar() {
    var msg = document.querySelector('#msg')
    var img = document.querySelector('#imagem')
    
    var data = new Date()    

    var hora = data.getHours().toString().padStart(2, '0')
    var minutos = data.getMinutes().toString().padStart(2, '0')

    msg.innerHTML = `Agora são ${hora}:${minutos} horas.`

    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        // bom dia
        img.src = 'fotomanha.png'
        document.body.style.background = '#AFAFAF'

    } else if (hora >= 12 && hora < 18) {
        // boa tarde
        img.src = 'fototarde.png'
        document.body.style.background = '#F2B90C'

    } else {
        // boa noite
        img.src = 'fotonoite.png'
        document.body.style.background = '#38445B'
    }
}



