const input = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");

botao.addEventListener("click", () => {

    const texto = input.value.trim();


if (
    input.value.trim() === "") return; // return: para o codigo todo se o input estuver vazio

const li = document.createElement("li");
li.innerText = texto;

li.addEventListener("click", () => {
    li.remove();
});

lista.appendChild(li);
input.value = ""; // tira o conteudo digitado na barra
input.focus(); // foco: ele permite digitar logo após adicionar um item na lista, sem precisar clicar no espeço de escrita

})