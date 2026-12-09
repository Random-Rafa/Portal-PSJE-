// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

/* Portal PSJE — alternância entre tema claro e escuro */
// Cria uma função que será executada imediatamente; isso mantém as variáveis internas isoladas.
(function () {
  // Ativa o modo estrito do JavaScript, que ajuda a evitar alguns erros de programação.
  'use strict';

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var STORAGE_KEY = 'psje-theme';
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var root = document.documentElement;

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function readTheme() {
    // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
    try {
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var saved = localStorage.getItem(STORAGE_KEY);
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    // Fecha o bloco de código iniciado anteriormente.
    } catch (error) {
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return 'light';
    // Fecha o bloco de código iniciado anteriormente.
    }
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function applyTheme(theme) {
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    root.setAttribute('data-theme', theme);
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var button = document.getElementById('themeToggle');
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!button) return;

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var darkActive = theme === 'dark';
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    button.setAttribute('aria-pressed', darkActive ? 'true' : 'false');
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    button.setAttribute('aria-label', darkActive ? 'Ativar tema claro' : 'Ativar tema escuro');
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    button.setAttribute('title', darkActive ? 'Ativar tema claro' : 'Ativar tema escuro');
    // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
    button.innerHTML = darkActive
      // Utiliza um valor especial do JavaScript: true/false representam verdadeiro/falso; null representa ausência intencional de valor.
      ? '<span class="theme-toggle-icon" aria-hidden="true">☀</span><span class="theme-toggle-label">Tema claro</span>'
      // Utiliza um valor especial do JavaScript: true/false representam verdadeiro/falso; null representa ausência intencional de valor.
      : '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span class="theme-toggle-label">Tema escuro</span>';
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Aplica a preferência salva antes de configurar o botão.
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var currentTheme = readTheme();
  // Executa esta instrução dentro da lógica da função.
  applyTheme(currentTheme);

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function addToggle() {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var header = document.querySelector('.site-header .header-row');
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!header || document.getElementById('themeToggle')) return;

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var button = document.createElement('button');
    // Atribui o valor à variável ou propriedade indicada.
    button.type = 'button';
    // Atribui o valor à variável ou propriedade indicada.
    button.id = 'themeToggle';
    // Atribui o valor à variável ou propriedade indicada.
    button.className = 'theme-toggle';
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    button.addEventListener('click', function () {
      // Lê o valor de um atributo HTML do elemento.
      currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      // Executa esta instrução dentro da lógica da função.
      applyTheme(currentTheme);
      // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
      try { localStorage.setItem(STORAGE_KEY, currentTheme); } catch (error) { /* preferência não disponível */ }
    // Fecha o bloco de código iniciado anteriormente.
    });

    // Insere o elemento criado dentro de outro elemento do HTML.
    header.appendChild(button);
    // Executa esta instrução dentro da lógica da função.
    applyTheme(currentTheme);
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (document.readyState === 'loading') {
    // Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
    document.addEventListener('DOMContentLoaded', addToggle);
  // Fecha o bloco de código iniciado anteriormente.
  } else {
    // Executa esta instrução dentro da lógica da função.
    addToggle();
  // Fecha o bloco de código iniciado anteriormente.
  }
// Fecha o bloco de código iniciado anteriormente.
})();
