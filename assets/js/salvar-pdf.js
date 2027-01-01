// Botão "Salvar em PDF": abre a impressão do navegador, onde se escolhe "Salvar como PDF".
document.querySelectorAll('.salvar-pdf button').forEach(function (botao) {
  botao.addEventListener('click', function () { window.print(); });
});
