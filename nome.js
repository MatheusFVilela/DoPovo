let slideAtual = 0;
let slides = document.getElementsByClassName('slide');

function mostrarSlide(n) {
  // Esconde todos
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove('ativo');
  }
  // Mostra o slide desejado
  slides[n].classList.add('ativo');
}

document.querySelector('.prev').onclick = function() {
  slideAtual--;
  if (slideAtual < 0) {
    slideAtual = slides.length - 1;
  }
  mostrarSlide(slideAtual);
};

document.querySelector('.next').onclick = function() {
  slideAtual++;
  if (slideAtual >= slides.length) {
    slideAtual = 0;
  }
  mostrarSlide(slideAtual);
};

// Mostra o primeiro slide ao iniciar
mostrarSlide(slideAtual);
