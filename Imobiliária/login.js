function login(){

    const email = document.getElementById("email").value;

    const senha = document.getElementById("senha").value;

    if(email === "admin@imobiliaria.com" && senha === "123456"){

        window.location.href = "admin.html";

    }

    else{

        document.getElementById("mensagem").innerHTML = "E-mail ou senha incorretos.";

    }

}