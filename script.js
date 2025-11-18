const btn = document.getElementById('btnToggle');
const mensagem = document.getElementById('mensagem');

const textoOriginal = mensagem.innerHTML;
let digitando = false;
let intervalo = null;

btn.addEventListener('click', () => {
  const audio = document.getElementById("bgm");
  audio.volume = 0.25;

  // Desbloqueia áudio no mobile ao clicar
  if (audio.paused) {
    audio.play().catch(() => {});
  }

  if (mensagem.classList.contains('show')) {
    mensagem.classList.remove('show');
    mensagem.innerHTML = textoOriginal;
    btn.textContent = 'Clica aqui para ler o textinho❤';
    clearInterval(intervalo);
    digitando = false;
  } else {
    mensagem.classList.add('show');
    btn.textContent = 'Esconde o textinho aii!';
    digitarComHTML(mensagem, textoOriginal, 35);
  }
});

function digitarComHTML(elemento, texto, velocidade) {
  if (digitando) return;
  digitando = true;

  elemento.innerHTML = '';
  let i = 0;
  let atual = '';
  let dentroTag = false;

  intervalo = setInterval(() => {
    let char = texto.charAt(i);

    if (char === '<') dentroTag = true;
    if (char === '>') dentroTag = false;

    atual += char;
    i++;

    if (!dentroTag || char === '>') {
      elemento.innerHTML = atual;
    }

    if (i >= texto.length) {
      clearInterval(intervalo);
      digitando = false;
    }
  }, velocidade);
}