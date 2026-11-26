const lateral = document.getElementById('lateral');
const fundo = document.getElementById('fundo');

function abrirMenu(abrir) {
  lateral.classList.toggle('aberta', abrir);
  fundo.classList.toggle('ativo', abrir);
}

document.getElementById('btn-menu').addEventListener('click', () => abrirMenu(true));
document.getElementById('fechar').addEventListener('click', () => abrirMenu(false));
fundo.addEventListener('click', () => abrirMenu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

document.getElementById('btn-sub').addEventListener('click', () => {
  document.getElementById('submenu').classList.toggle('aberto');
});