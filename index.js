// DATA DO INÍCIO DO NAMORO
const inicio = new Date("2025-11-10");

function atualizarTempo() {
  const agora = new Date();
  const diff = agora - inicio;
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("tempo").innerText =
    `${dias} dias, ${horas} horas e ${minutos} minutos`;
}
setInterval(atualizarTempo, 1000);
atualizarTempo();

function abrirCarta() {
  document.getElementById("intro").style.display = "none";

  document.querySelectorAll(".hidden").forEach((sec, index) => {
    setTimeout(() => {
      sec.style.display = "block";
    }, index * 600);
  });
}

// Corações discretos
setInterval(() => {
  const heart = document.createElement("div");
  heart.innerText = "♡";
  heart.style.position = "fixed";
  heart.style.bottom = "0";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.opacity = "0.4";
  heart.style.animation = "subir 6s linear";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 2000);


// Mensagem surpresa
function mostrarMensagem() {
  document.getElementById("mensagemOculta").style.display = "block";
}

// Lightbox
function abrirLightbox(img) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = img.src;
}
function fecharLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Corações
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}, 800);
