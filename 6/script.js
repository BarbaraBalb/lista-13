function salvar() {
    const input = document.getElementById('digitar');
    const paragrafo = document.getElementById('novo')

    
    if (input.value.trim() === "") {
        alert('digite algo para salvar!');
        return;
    }


    const novo = document.createElement("p");
    novo.innerText = input.value;

    paragrafo.appendChild(novo);
    input.value = "";  // limpa o campo após a criação do p
    input.focus();
}

function apagar() {
    const novo = document.getElementById('novo');

    novo.innerText = "";
}