const botao = document.querySelector("button")
const titulo = document.querySelector("h1")
botao.addEventListener("click", mudarTitulo)

function mudarTitulo(evento) {
    titulo.textContent = 'Outro titulo'

    
}


