// Galeria do portfólio: abre a imagem ampliada na mesma página, com setas.
// Sem JavaScript (ou com Ctrl + clique), o link abre a imagem em outra aba.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.galeria__item a'));
  if (!links.length || !window.HTMLDialogElement) return;

  var atual = 0;
  var inicioX = null;
  var inicioY = null;

  var janela = document.createElement('dialog');
  janela.className = links.length > 1 ? 'visor' : 'visor visor--unica';
  janela.setAttribute('aria-label', 'Imagem ampliada');
  janela.innerHTML =
    '<div class="visor__palco"><img class="visor__imagem" alt=""></div>' +
    '<p class="visor__legenda" aria-live="polite"><span class="visor__texto"></span> <span class="visor__conta"></span></p>' +
    '<button class="visor__botao visor__botao--anterior" type="button" aria-label="Imagem anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<button class="visor__botao visor__botao--proxima" type="button" aria-label="Próxima imagem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' +
    '<button class="visor__botao visor__botao--fechar" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.appendChild(janela);

  var imagem = janela.querySelector('.visor__imagem');
  var texto = janela.querySelector('.visor__texto');
  var conta = janela.querySelector('.visor__conta');

  function mostrar(n) {
    atual = (n + links.length) % links.length;
    var link = links[atual];
    var miniatura = link.querySelector('img');
    var legenda = link.parentNode.querySelector('figcaption');
    imagem.src = link.href;
    imagem.alt = miniatura.alt.replace(' (abre a imagem ampliada)', '');
    imagem.width = miniatura.getAttribute('width');
    imagem.height = miniatura.getAttribute('height');
    texto.textContent = legenda ? legenda.textContent : '';
    conta.textContent = (atual + 1) + ' de ' + links.length;
  }

  links.forEach(function (link, n) {
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      mostrar(n);
      janela.showModal();
      document.documentElement.classList.add('visor-aberto');
    });
  });

  janela.querySelector('.visor__botao--anterior').addEventListener('click', function () { mostrar(atual - 1); });
  janela.querySelector('.visor__botao--proxima').addEventListener('click', function () { mostrar(atual + 1); });
  janela.querySelector('.visor__botao--fechar').addEventListener('click', function () { janela.close(); });
  janela.addEventListener('close', function () { document.documentElement.classList.remove('visor-aberto'); });

  // Clique fora da imagem fecha
  janela.addEventListener('click', function (e) {
    if (e.target === janela || e.target.classList.contains('visor__palco')) janela.close();
  });

  janela.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });

  // Deslizar o dedo; não vale com dois dedos nem com a tela ampliada
  janela.addEventListener('touchstart', function (e) {
    var ampliada = window.visualViewport && window.visualViewport.scale > 1.05;
    inicioX = e.touches.length === 1 && !ampliada ? e.touches[0].clientX : null;
    inicioY = e.touches[0].clientY;
  }, { passive: true });
  janela.addEventListener('touchend', function (e) {
    if (inicioX === null) return;
    var dx = e.changedTouches[0].clientX - inicioX;
    var dy = e.changedTouches[0].clientY - inicioY;
    inicioX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(atual + (dx < 0 ? 1 : -1));
  });
})();
