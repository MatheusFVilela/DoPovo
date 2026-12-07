function MudarFoto() {

    const imagem = document.querySelector('img[src="produtor.png"]');
    imagem.src = "agricultora_icon.png"
    
}

const imagensPerfil = [
    "produtor.png",
    "agricultora_icon.png",
    "agricultor_2.png",
    "agricultora_2.png"
];
let indiceAtual = 0;

function MudarFoto() {
    indiceAtual = (indiceAtual + 1) % imagensPerfil.length;
    document.getElementById("PerfilJosé").src = imagensPerfil[indiceAtual];
    atualizarBolinhas();
}

function atualizarBolinhas() {
    const bolinhas = document.querySelectorAll(".bolinha-perfil");
    bolinhas.forEach((bolinha, idx) => {
        if (idx === indiceAtual) {
            bolinha.classList.add("active");
        } else {
            bolinha.classList.remove("active");
        }
    });
}

// Inicializa as bolinhas corretas ao carregar a página
document.addEventListener("DOMContentLoaded", atualizarBolinhas);
