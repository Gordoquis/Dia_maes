const fotos = ["mae.jpg", "mae1.jpeg", "mae2.jpeg"];

const frases = [
  "Para a melhor mãe do mundo",
  "Obrigado por tudo, mãe!",
  "Te amo muito, mãe ♥"
];

const petalsEmojis = ['🌸', '🌺', '💮', '🌷', '💕'];

let idx = 0;

const img     = document.getElementById('imagem');
const counter = document.getElementById('counter');
const h1      = document.getElementById('frase');
const dotsEl  = document.getElementById('dots');
const petals  = document.getElementById('petals');

// Cria bolinhas indicadoras
fotos.forEach((_, i) => {
  const d = document.createElement('span');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.onclick = () => irPara(i);
  dotsEl.appendChild(d);
});

// Atualiza bolinhas e contador
function atualizarDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
  counter.textContent = `${idx + 1} / ${fotos.length}`;
}

// Vai para um índice específico com animação
function irPara(novoIdx) {
  if (novoIdx === idx) return;

  img.classList.add('fade-out');
  h1.style.opacity = '0';

  setTimeout(() => {
    idx = ((novoIdx % fotos.length) + fotos.length) % fotos.length;
    img.src = fotos[idx];
    h1.textContent = frases[idx] || frases[0];
    atualizarDots();
    img.classList.remove('fade-out');
    h1.style.opacity = '1';
  }, 420);
}

// Avança ou volta uma foto
function mudarFoto(dir) {
  irPara(idx + dir);
}

// Navegação por teclado (setas)
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') mudarFoto(1);
  if (e.key === 'ArrowLeft')  mudarFoto(-1);
});

// Swipe no celular
let startX = 0;
img.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
img.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 40) mudarFoto(dx < 0 ? 1 : -1);
});

// Gera pétalas flutuantes
for (let i = 0; i < 18; i++) {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = petalsEmojis[Math.floor(Math.random() * petalsEmojis.length)];
  p.style.left             = (Math.random() * 100) + 'vw';
  p.style.fontSize         = (0.9 + Math.random() * 1.1) + 'rem';
  p.style.animationDuration = (6 + Math.random() * 10) + 's';
  p.style.animationDelay   = (Math.random() * 12) + 's';
  petals.appendChild(p);
}