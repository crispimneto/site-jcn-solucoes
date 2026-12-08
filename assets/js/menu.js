// Menu sanduíche (celular). Sem JavaScript, o menu aparece aberto normalmente.
(function () {
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu-principal');
  if (!botao || !menu) return;

  function alternar(abrir) {
    botao.setAttribute('aria-expanded', abrir);
    botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('aberto', abrir);
  }

  botao.addEventListener('click', function () {
    alternar(botao.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) { alternar(false); botao.focus(); }
  });
})();
