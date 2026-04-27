function paragrafoNovo() {
    const criado = document.getElementById('criado');
     
    const novo = document.createElement("p");
    novo.innerText = "Novo paragrafo criado!"

    criado.appendChild(novo);
    
}