// 1. Teclas de código no fundo
const simbolos = ['</>', '{ }', 'Ctrl', '=>', '( )', ';', 'Enter', 'PHP',
                  'JS', 'SQL', '&&', 'Tab', '[ ]', 'git', 'Esc', '!='];
const fundo = document.querySelector('.teclas');

const teclas = simbolos.map((simbolo, i) => {
  const tecla = document.createElement('i');
  tecla.textContent = simbolo;
  // alterna entre o lado esquerdo e o direito da tela
  const posicao = i % 2 ? 70 + (i * 7) % 22 : 3 + (i * 5) % 24;
  tecla.style.left = posicao + '%';
  fundo.append(tecla);
  return tecla;
});

function moverTeclas() {
  const altura = window.innerHeight + 120;
  const rolagem = window.scrollY;

  teclas.forEach((tecla, i) => {
    const velocidade = 0.25 + (i % 4) * 0.15;
    // o resto da divisão faz a tecla voltar para baixo quando sai da tela
    const topo = (((i * 137 - rolagem * velocidade) % altura) + altura) % altura - 60;
    const giro = (i % 5 - 2) * 8 + rolagem * 0.03 * (i % 2 ? 1 : -1);
    tecla.style.top = topo + 'px';
    tecla.style.transform = `rotate(${giro}deg)`;
  });
}

window.addEventListener('scroll', moverTeclas, { passive: true });
window.addEventListener('resize', moverTeclas);
moverTeclas();

// 2. Palavras que sobem quando o texto aparece na tela
function separarPalavras(elemento) {
  const palavras = elemento.textContent.trim().split(/\s+/);
  elemento.textContent = '';

  palavras.forEach((palavra, i) => {
    const mascara = document.createElement('span');
    const texto = document.createElement('span');
    mascara.className = 'w';
    texto.textContent = palavra;
    // o texto de apresentação é longo, então anima palavra por palavra, sem limite de atraso
    const intro = elemento.matches('header p:not(.cargo)');
    const atraso = intro ? 300 + i * 55 : Math.min(i * 50, 900);
    texto.style.setProperty('--d', atraso + 'ms');
    if (intro) texto.style.transitionDuration = '1.2s';
    mascara.append(texto);
    elemento.append(mascara, ' ');
  });
}

if ('IntersectionObserver' in window) {
  // só elementos sem filhos, para não apagar links
  const alvos = [...document.querySelectorAll('h1, h2, h3, p, li')]
    .filter((elemento) => elemento.children.length === 0);

  alvos.forEach(separarPalavras);
  document.documentElement.classList.add('anima');

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('v');
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  // espera a tela desenhar o estado inicial antes de animar
  requestAnimationFrame(() => {
    requestAnimationFrame(() => alvos.forEach((el) => observador.observe(el)));
  });
}
