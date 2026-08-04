const botao = document.querySelector("button")
const titulo = document.querySelector("h1")
const titulo1 = "Texto do h1"
const titulo2 = "Outro titulo"
botao.addEventListener("click", mudarTitulo)

function mudarTitulo(evento) {
    if(titulo.textContent === titulo1){
        titulo.textContent = titulo2
    }
    else{
        titulo.textContent = titulo1
    }
}


