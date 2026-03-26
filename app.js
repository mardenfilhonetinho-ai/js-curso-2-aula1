let titulo = document.querySelector('h1')
titulo.innerHTML = 'Boas-vindas ao jogo do número secreto'

let paragrafo = document.querySelector('p')
paragrafo.innerHTML = 'Chute um número entre 1 e 10'

let numeroSecreto = Math.floor(Math.random() * 10) + 1

function verificarChute() {
    let chute = document.querySelector('input').value
    chute = Number(chute)

    if (chute == numeroSecreto) {
        let chuteCorreto = document.querySelector('.texto__paragrafo')
        chuteCorreto.innerHTML = 'Parabéns! Você acertou o número secreto.'
        document.querySelector('button:not(#reiniciar)').disabled = true
        document.querySelector('#reiniciar').disabled = false
    } else {
        if (chute < numeroSecreto) {
            let dica = document.querySelector('.texto__paragrafo')
            dica.innerHTML = 'O número secreto é maior do que ' + chute
        } else {
            let dica = document.querySelector('.texto__paragrafo')
            dica.innerHTML = 'O número secreto é menor do que ' + chute
        }
    }
}

function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 10) + 1
    document.querySelector('input').value = ''
    document.querySelector('.texto__paragrafo').innerHTML = 'Chute um número entre 1 e 10'
    document.querySelector('button:not(#reiniciar)').disabled = false
    document.querySelector('#reiniciar').disabled = true
    document.querySelector('input').focus()
}
