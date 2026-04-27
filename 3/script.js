const botao = document.getElementById("mudar")
const titulo = document.getElementById("titulo");

botao.addEventListener('click', () => {
 titulo.classList.toggle ("cor-azul")
})