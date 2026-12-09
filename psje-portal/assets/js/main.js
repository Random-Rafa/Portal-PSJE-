// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

// Portal PSJE — comportamento compartilhado entre todas as páginas públicas
// Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
document.addEventListener('DOMContentLoaded', function () {

  // ----- menu mobile -----
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var openBtn = document.getElementById('openMobileNav');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var closeBtn = document.getElementById('closeMobileNav');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var mobileNav = document.getElementById('mobileNav');

  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (openBtn && mobileNav) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    openBtn.addEventListener('click', function () {
      // Adiciona uma classe CSS ao elemento, ativando os estilos associados a ela.
      mobileNav.classList.add('open');
      // Define um atributo HTML no elemento, como aria-label ou data-theme.
      openBtn.setAttribute('aria-expanded', 'true');
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (closeBtn && mobileNav) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    closeBtn.addEventListener('click', function () {
      // Remove o elemento da página.
      mobileNav.classList.remove('open');
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (mobileNav) {
    // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
    mobileNav.querySelectorAll('a').forEach(function (link) {
      // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
      link.addEventListener('click', function () {
        // Remove o elemento da página.
        mobileNav.classList.remove('open');
        // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
        if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      // Fecha o bloco de código iniciado anteriormente.
      });
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // ----- ano automático no rodapé -----
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var yearEl = document.getElementById('year');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // ----- botões flutuantes de redes sociais ainda não configurados -----
  // Enquanto o href continuar "#" (placeholder, ver comentários EDITAR no
  // HTML), o clique não deve fazer a página saltar para o topo.
  // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
  document.querySelectorAll('.social-btn').forEach(function (btn) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    btn.addEventListener('click', function (ev) {
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (btn.getAttribute('href') === '#') { ev.preventDefault(); }
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  });

  // ----- notícias da Home: "Leia mais" / "Ler menos" -----
  // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
  document.querySelectorAll('.news-more').forEach(function (btn) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    btn.addEventListener('click', function () {
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var row = btn.closest('.news-row');
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (!row) return;
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var expanded = row.classList.toggle('expanded');
      // Altera o texto interno do elemento sem interpretar tags HTML.
      btn.textContent = expanded ? 'Ler menos' : 'Leia mais';
      // Define um atributo HTML no elemento, como aria-label ou data-theme.
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  });
// Fecha o bloco de código iniciado anteriormente.
});
