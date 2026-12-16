const formulario = document.getElementById("cadastro");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Na próxima etapa este imóvel será salvo no Firebase.");

});

function logout(){

    window.location.href="login.html";

}