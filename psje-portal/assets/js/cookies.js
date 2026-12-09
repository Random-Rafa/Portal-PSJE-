// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

/* Portal PSJE — aviso de privacidade e armazenamento local */
// Cria uma função que será executada imediatamente; isso mantém as variáveis internas isoladas.
(function () {
  // Ativa o modo estrito do JavaScript, que ajuda a evitar alguns erros de programação.
  'use strict';

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var STORAGE_KEY = 'psje-privacy-consent';

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function hasAccepted() {
    // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
    try {
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return localStorage.getItem(STORAGE_KEY) === 'accepted';
    // Fecha o bloco de código iniciado anteriormente.
    } catch (error) {
      // Se o navegador bloquear o armazenamento, o aviso continua disponível.
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return false;
    // Fecha o bloco de código iniciado anteriormente.
    }
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function saveAcceptance() {
    // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
    try {
      // Salva um valor no armazenamento local do navegador; ele pode continuar disponível em visitas futuras.
      localStorage.setItem(STORAGE_KEY, 'accepted');
    // Fecha o bloco de código iniciado anteriormente.
    } catch (error) {
      // O banner ainda será fechado nesta visita, mesmo sem persistência disponível.
    // Fecha o bloco de código iniciado anteriormente.
    }
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function showBanner() {
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (hasAccepted() || document.getElementById('privacyCookieBanner')) return;

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var banner = document.createElement('aside');
    // Atribui o valor à variável ou propriedade indicada.
    banner.id = 'privacyCookieBanner';
    // Atribui o valor à variável ou propriedade indicada.
    banner.className = 'cookie-banner';
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    banner.setAttribute('role', 'region');
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    banner.setAttribute('aria-labelledby', 'privacyCookieTitle');
    // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
    banner.innerHTML =
      // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
      '<div class="cookie-banner-content">' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '<h2 id="privacyCookieTitle">Privacidade e armazenamento local</h2>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '<p>Este portal utiliza o armazenamento local do navegador para lembrar sua preferência de tema e registrar que você confirmou este aviso. As solicitações enviadas pelo formulário são encaminhadas ao Google Forms.</p>' +
      // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
      '</div>' +
      // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
      '<button type="button" id="acceptPrivacyNotice">Entendi e aceito</button>';

    // Insere o elemento criado dentro de outro elemento do HTML.
    document.body.appendChild(banner);

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var acceptButton = document.getElementById('acceptPrivacyNotice');
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    acceptButton.addEventListener('click', function () {
      // Executa esta instrução dentro da lógica da função.
      saveAcceptance();
      // Adiciona uma classe CSS ao elemento, ativando os estilos associados a ela.
      banner.classList.add('is-hiding');
      // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
      banner.addEventListener('transitionend', function (event) {
        // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
        if (event.target === banner && event.propertyName === 'opacity') banner.remove();
      // Fecha o bloco de código iniciado anteriormente.
      }, { once: true });
      // Fallback para navegadores que não disparem transitionend.
      // Agenda a execução de uma função depois do tempo indicado em milissegundos.
      window.setTimeout(function () {
        // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
        if (banner.isConnected) banner.remove();
      // Fecha o bloco de código iniciado anteriormente.
      }, 400);
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (document.readyState === 'loading') {
    // Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
    document.addEventListener('DOMContentLoaded', showBanner);
  // Fecha o bloco de código iniciado anteriormente.
  } else {
    // Executa esta instrução dentro da lógica da função.
    showBanner();
  // Fecha o bloco de código iniciado anteriormente.
  }
// Fecha o bloco de código iniciado anteriormente.
})();
