// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

// Portal PSJE — /portal-8f3k2/entrar.html
//
// ATENÇÃO — ISTO NÃO É AUTENTICAÇÃO REAL:
// Usuário e senha estão fixos aqui no JavaScript, que qualquer visitante
// pode ler abrindo "Ver código-fonte" no navegador. Esconder a URL desta
// página (ver README) reduz a chance de alguém achar por acaso, mas não
// substitui autenticação de verdade. Antes de publicar este site fora de
// um protótipo/apresentação, troque isto por um login no servidor.

// Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
document.addEventListener('DOMContentLoaded', function () {
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var ADMIN_USER = 'admin';
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var ADMIN_PASS = 'psje2026';

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var form = document.getElementById('loginForm');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (!form) return;

  // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
  form.querySelectorAll('input').forEach(function (el) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    el.addEventListener('input', function () { el.closest('.field').classList.remove('has-error'); });
  // Fecha o bloco de código iniciado anteriormente.
  });

  // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
  form.addEventListener('submit', function (ev) {
    // Cancela o comportamento padrão do navegador, por exemplo, enviar o formulário e recarregar a página.
    ev.preventDefault();

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var user = document.getElementById('loginUser');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var pass = document.getElementById('loginPass');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var status = document.getElementById('loginStatus');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var submitBtn = form.querySelector('button[type="submit"]');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var valid = true;

    // Executa a função fornecida uma vez para cada item do array; não cria outro array.
    [user, pass].forEach(function (field) {
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var wrapper = field.closest('.field');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var ok = field.value.trim() !== '';
      // Alterna uma classe: adiciona se estiver ausente ou remove se já estiver presente.
      wrapper.classList.toggle('has-error', !ok);
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (!ok) valid = false;
    // Fecha o bloco de código iniciado anteriormente.
    });

    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!valid) {
      // Atribui o valor à variável ou propriedade indicada.
      status.className = 'form-status error show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      status.innerHTML = '<svg class="icon"><use href="#i-alert-circle"/></svg><span>Preencha usuário e senha para continuar.</span>';
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return;
    // Fecha o bloco de código iniciado anteriormente.
    }

    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (user.value.trim() === ADMIN_USER && pass.value === ADMIN_PASS) {
      // Salva um valor no armazenamento local do navegador; ele pode continuar disponível em visitas futuras.
      localStorage.setItem('psje_admin', '1');
      // Atribui o valor à variável ou propriedade indicada.
      status.className = 'form-status success show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      status.innerHTML = '<svg class="icon"><use href="#i-check-circle"/></svg><span>Login realizado. Entrando…</span>';
      // Desativa ou reativa o botão/campo para impedir ou permitir interação.
      submitBtn.disabled = true;
      // Altera o texto interno do elemento sem interpretar tags HTML.
      submitBtn.textContent = 'Entrando…';
      // Agenda a execução de uma função depois do tempo indicado em milissegundos.
      setTimeout(function () { window.location.href = '../eventos.html'; }, 700);
    // Fecha o bloco de código iniciado anteriormente.
    } else {
      // Atribui o valor à variável ou propriedade indicada.
      status.className = 'form-status error show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      status.innerHTML = '<svg class="icon"><use href="#i-alert-circle"/></svg><span>Usuário ou senha incorretos.</span>';
    // Fecha o bloco de código iniciado anteriormente.
    }
  // Fecha o bloco de código iniciado anteriormente.
  });
// Fecha o bloco de código iniciado anteriormente.
});
