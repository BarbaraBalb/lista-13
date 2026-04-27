function remover() {
    const ultimo = document.querySelector('#lista li:last-child'); // procura um li dentro da lista, last-child pega o ultimo li da lista

    if (ultimo) {
        ultimo.remove();
    } else {
        alert("Não há itens para remover");
    }
}