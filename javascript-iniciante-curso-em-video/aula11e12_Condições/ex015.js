// condição aninhada

var horaAgora = new Date()

var hora = horaAgora.getHours().toString().padStart(2, '0')
var minutos = horaAgora.getMinutes().toString().padStart(2, '0')

if (hora < 12) {

    console.log(`Agora são exatamente ${hora}:${minutos}. Tenha um bom dia!`)
  
} else if (hora >= 12 && hora < 18) {

    console.log(`Agora são exatamente ${hora}:${minutos}. Tenha uma boa tarde!`)

} else {

    console.log(`Agora são exatamente ${hora}:${minutos}. Tenha uma boa noite!`)

}