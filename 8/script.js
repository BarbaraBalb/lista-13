function ateCinco() {
const gerar = document.getElementById('criacao');

gerar.innerHTML = "";

for (let i = 1; i <= 5; i++) {
    const numeroNovo = document.createElement("p");
    numeroNovo.innerHTML = `Número: ${i}`; 
    gerar.appendChild(numeroNovo);
}

} 