// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

// Portal PSJE — página de solicitação
//
// ATENÇÃO — INTEGRAÇÃO COM BACKEND:
// Este é um site estático (HTML/CSS/JS puro), sem servidor. O formulário
// abaixo valida os campos e mostra uma confirmação visual, mas não envia
// e-mail de verdade. Para que as solicitações cheguem à secretaria, troque
// a função "enviarSolicitacao" por uma chamada a um serviço como Formspree,
// EmailJS ou Google Forms / Apps Script.

// Portal PSJE — página de solicitação integrada com o Google Forms
// Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
document.addEventListener('DOMContentLoaded', function () {
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var form = document.getElementById('solicitacaoForm');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (!form) return;

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var status = document.getElementById('solicitacaoStatus');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var successPanel = document.getElementById('formSuccess');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var phonePattern = /^[\d\s()+-]{8,}$/;

  // URL final de resposta do seu Google Forms
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeauGeqHAnOIkAwRLLTHCwMO6XseiA-Q7EYbPqFp8wLJbahKA/formResponse';

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function markField(el, ok) {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var wrapper = el.closest('.field');
    // Alterna uma classe: adiciona se estiver ausente ou remove se já estiver presente.
    wrapper.classList.toggle('has-error', !ok);
    // Encerra a função e devolve o valor indicado para quem a chamou.
    return ok;
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
  form.querySelectorAll('input, select, textarea').forEach(function (el) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    el.addEventListener('input', function () { el.closest('.field').classList.remove('has-error'); });
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    el.addEventListener('change', function () { el.closest('.field').classList.remove('has-error'); });
  // Fecha o bloco de código iniciado anteriormente.
  });

  // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
  form.addEventListener('submit', function (ev) {
    // Cancela o comportamento padrão do navegador, por exemplo, enviar o formulário e recarregar a página.
    ev.preventDefault();

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var nome = document.getElementById('solNome');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var contato = document.getElementById('solContato');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var setor = document.getElementById('solSetor');
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var mensagem = document.getElementById('solMensagem');

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var valid = true;
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    valid = markField(nome, nome.value.trim().length >= 3) && valid;
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    valid = markField(contato, emailPattern.test(contato.value.trim()) || phonePattern.test(contato.value.trim())) && valid;
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    valid = markField(setor, setor.value !== '') && valid;
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    valid = markField(mensagem, mensagem.value.trim().length >= 10) && valid;

    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!valid) {
      // Atribui o valor à variável ou propriedade indicada.
      status.className = 'form-status error show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      status.innerHTML = '<svg class="icon"><use href="#i-alert-circle"/></svg><span>Verifique os campos destacados antes de enviar.</span>';
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return;
    // Fecha o bloco de código iniciado anteriormente.
    }

    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var setorTexto = setor.options[setor.selectedIndex].textContent;
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var submitBtn = form.querySelector('button[type="submit"]');

    // Desativa ou reativa o botão/campo para impedir ou permitir interação.
    submitBtn.disabled = true;
// Monta os dados no formato padrão de formulário HTML
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var formData = new URLSearchParams();
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    formData.append('entry.92951713', nome.value.trim());      // Nome completo
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    formData.append('entry.2121745194', contato.value.trim()); // E-mail ou celular
    // Adiciona um campo e seu valor à estrutura de dados que será enviada.
    formData.append('entry.974784037', setorTexto);           // Enviar para (Setor)
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    formData.append('entry.432932561', mensagem.value.trim()); // Mensagem

    // Faz uma requisição HTTP para o endereço informado; neste caso, envia dados ao Google Forms.
    fetch(GOOGLE_FORM_URL, {
      // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
      method: 'POST',
      // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
      mode: 'no-cors',
      headers: {
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        'Content-Type': 'application/x-www-form-urlencoded'
      // Fecha o bloco de código iniciado anteriormente.
      },
      // Converte o valor para uma representação em texto.
      body: formData.toString()
    // Fecha o bloco de código iniciado anteriormente.
    })
    // Define a função executada quando a operação assíncrona é concluída com sucesso.
    .then(function () {
      // Remove o elemento da página.
      status.classList.remove('show');
      // Adiciona uma classe CSS ao elemento, ativando os estilos associados a ela.
      form.classList.add('hidden');
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (successPanel) {
        // Busca o primeiro elemento do HTML que corresponde ao seletor CSS informado.
        successPanel.querySelector('[data-setor-nome]').textContent = setorTexto;
        // Adiciona uma classe CSS ao elemento, ativando os estilos associados a ela.
        successPanel.classList.add('visible');
        // Define um atributo HTML no elemento, como aria-label ou data-theme.
        successPanel.setAttribute('tabindex', '-1');
        // Coloca o foco do teclado nesse elemento.
        successPanel.focus();
      // Fecha o bloco de código iniciado anteriormente.
      }
    // Fecha o bloco de código iniciado anteriormente.
    })
    // Define a função executada quando a operação assíncrona apresenta uma falha.
    .catch(function () {
      // Atribui o valor à variável ou propriedade indicada.
      status.className = 'form-status error show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      status.innerHTML = '<svg class="icon"><use href="#i-alert-circle"/></svg><span>Ocorreu um erro ao enviar. Tente novamente mais tarde.</span>';
      // Desativa ou reativa o botão/campo para impedir ou permitir interação.
      submitBtn.disabled = false;
      // Altera o texto interno do elemento sem interpretar tags HTML.
      submitBtn.textContent = 'Enviar solicitação';
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  });
// Fecha o bloco de código iniciado anteriormente.
});
