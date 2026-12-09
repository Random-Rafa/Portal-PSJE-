// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

// Portal PSJE — página de doações
// Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
document.addEventListener('DOMContentLoaded', function () {
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var btn = document.getElementById('copyPix');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var keyEl = document.getElementById('pixKey');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (!btn || !keyEl) return;

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var original = btn.innerHTML;

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function showResult(success) {
    // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
    btn.innerHTML = success
      // Atribui o valor à variável ou propriedade indicada.
      ? '<svg class="icon icon-14"><use href="#i-check-circle"/></svg> Copiada!'
      // Atribui o valor à variável ou propriedade indicada.
      : '<svg class="icon icon-14"><use href="#i-alert-circle"/></svg> Selecione e copie manualmente';
    // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
    setTimeout(function () { btn.innerHTML = original; }, success ? 1800 : 2600);
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Fallback manual para quando a Clipboard API não está disponível
  // (comum ao abrir o arquivo direto via file://, sem servidor).
  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function copyFallback(text) {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var area = document.createElement('textarea');
    // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
    area.value = text;
    // Define um atributo HTML no elemento, como aria-label ou data-theme.
    area.setAttribute('readonly', '');
    // Altera diretamente uma propriedade CSS do elemento.
    area.style.position = 'fixed';
    // Altera diretamente uma propriedade CSS do elemento.
    area.style.opacity = '0';
    // Insere o elemento criado dentro de outro elemento do HTML.
    document.body.appendChild(area);
    // Seleciona o conteúdo de texto do campo.
    area.select();
    // Define o trecho do texto que ficará selecionado no campo.
    area.setSelectionRange(0, text.length);
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var ok = false;
    // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    // Executa esta instrução dentro da lógica da função.
    document.body.removeChild(area);
    // Encerra a função e devolve o valor indicado para quem a chamou.
    return ok;
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
  btn.addEventListener('click', function () {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var text = keyEl.textContent.trim();

    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (navigator.clipboard && navigator.clipboard.writeText) {
      // Solicita ao navegador que copie o texto para a área de transferência.
      navigator.clipboard.writeText(text)
        // Define a função executada quando a operação assíncrona é concluída com sucesso.
        .then(function () { showResult(true); })
        // Define a função executada quando a operação assíncrona apresenta uma falha.
        .catch(function () { showResult(copyFallback(text)); });
    // Fecha o bloco de código iniciado anteriormente.
    } else {
      // Executa esta instrução dentro da lógica da função.
      showResult(copyFallback(text));
    // Fecha o bloco de código iniciado anteriormente.
    }
  // Fecha o bloco de código iniciado anteriormente.
  });
// Fecha o bloco de código iniciado anteriormente.
});
