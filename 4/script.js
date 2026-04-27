function gerarTabuada() {
    const num = document.getElementById("input").value;
    const resultado = document.getElementById("resultado");

    if (num === "") {
        alert("Por favor, digite um número!");
        return;
    }

    resultado.innerHTML = ""; // limpa o resultado anterior antes de gerar o novo


    for (let i = 1; i <= 10; i++) { // o Loop: começa em 1, vai até 10, aumenta 1 por vez

        const linha = document.createElement("p");
        linha.innerText = `${num} x ${i} = ${num * i}`; // calcula o valor num com o i, mistura as strings (texto) com as variaveis
        resultado.appendChild(linha);
    }
}
//estudar esse