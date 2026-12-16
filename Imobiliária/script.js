// Destaca o menu conforme a seção visível

const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let atual = "";

    document.querySelectorAll("section").forEach(sec => {

        const topo = sec.offsetTop - 120;

        if(window.scrollY >= topo){

            atual = sec.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("ativo");

        if(link.getAttribute("href") === "#" + atual){

            link.classList.add("ativo");

        }

    });

});

const formulario = document.querySelector(".form-contato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

    formulario.reset();

});