function mudar() {

   const escrita = document.querySelectorAll('.texto');


    escrita.forEach(function(item){ // item é uma variavel temporaria que representa a div na qual o forEach etá passando
        item.innerText = "Texto alterado pelo javaScript!";
    });
      
}