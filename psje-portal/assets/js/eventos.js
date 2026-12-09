// ================================================================
// CÓPIA COMENTADA PARA ESTUDO — Portal PSJE
// Os comentários explicam o que o código faz e não são executados.
// A lógica original foi preservada.
// ================================================================

// Portal PSJE — página de eventos
// Espera o HTML ser carregado antes de procurar elementos e configurar os comportamentos da página.
document.addEventListener('DOMContentLoaded', function () {

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var STORAGE_KEY = 'psje_events';
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var ADMIN_KEY = 'psje_admin';
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var CAT_LABEL = { missa: 'Missa especial', celebracao: 'Celebração', pastoral: 'Pastoral e grupos' };
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

  // Eventos de exemplo — substituir pelos eventos reais da paróquia.
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var SEED_EVENTS = [
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e1', title: 'Encontro de Casais', category: 'pastoral', date: '2026-10-11', time: '16:00', location: 'Salão paroquial', desc: 'Encontro mensal do grupo de casais, com partilha e lanche comunitário.' },
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e2', title: 'Retiro da Pastoral da Família', category: 'pastoral', date: '2026-10-25', time: '08:00', location: 'Casa de retiros', desc: 'Fim de semana de retiro para casais e famílias. Inscrições na secretaria.' },
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e3', title: 'Missa em ação de graças', category: 'celebracao', date: '2026-11-15', time: '19:00', location: 'Igreja matriz', desc: 'Celebração especial de ação de graças pela comunidade, seguida de confraternização.' },
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e4', title: 'Novena de Natal', category: 'celebracao', date: '2026-12-16', time: '19:30', location: 'Igreja matriz', desc: 'Início da novena preparatória para o Natal, com celebração diária às 19h30.' },
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e5', title: 'Festa de São João Evangelista', category: 'celebracao', date: '2026-12-27', time: '10:00', location: 'Igreja matriz e área externa', desc: 'Festa do padroeiro da paróquia, com missa solene e celebração comunitária.' },
    // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
    { id: 'e6', title: 'Terço dos Homens', category: 'missa', date: '2026-10-06', time: '20:00', location: 'Capela do Santíssimo', desc: 'Grupo de oração masculino, aberto a todos os homens da comunidade.' }
  // Executa esta instrução dentro da lógica da função.
  ];

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function loadEvents() {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var raw = localStorage.getItem(STORAGE_KEY);
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (raw) {
      // Inicia um trecho que pode gerar erro; um catch pode tratar esse erro.
      try { return JSON.parse(raw); } catch (e) { /* dados corrompidos: reinicia com os exemplos */ }
    // Fecha o bloco de código iniciado anteriormente.
    }
    // Salva um valor no armazenamento local do navegador; ele pode continuar disponível em visitas futuras.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS));
    // Encerra a função e devolve o valor indicado para quem a chamou.
    return SEED_EVENTS.slice();
  // Fecha o bloco de código iniciado anteriormente.
  }
  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function saveEvents(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }
  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function isAdmin() { return localStorage.getItem(ADMIN_KEY) === '1'; }

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function escapeHtml(str) {
    // Encerra a função e devolve o valor indicado para quem a chamou.
    return String(str).replace(/[&<>"']/g, function (c) {
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }
  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function formatBadge(iso) {
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var parts = iso.split('-').map(Number);
    // Encerra a função e devolve o valor indicado para quem a chamou.
    return { day: String(parts[2]).padStart(2, '0'), month: MONTHS[parts[1] - 1] || '' };
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var events = loadEvents();
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var activeFilter = 'todos';

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var listEl = document.getElementById('eventList');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var adminPanel = document.getElementById('adminPanel');
  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var guestNote = document.getElementById('guestNote');

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function renderAuthArea() {
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!adminPanel || !guestNote) return;
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (isAdmin()) { adminPanel.style.display = 'block'; guestNote.style.display = 'none'; }
    // Define o caminho alternativo, executado quando a condição anterior é falsa.
    else { adminPanel.style.display = 'none'; guestNote.style.display = 'flex'; }
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma função reutilizável, que reúne instruções para executar uma tarefa.
  function render() {
    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (!listEl) return;
    // Ordena os elementos do array usando a regra de comparação fornecida.
    events.sort(function (a, b) { return a.date.localeCompare(b.date); });
    // Declara uma variável: um espaço nomeado onde o código guarda um valor.
    var filtered = activeFilter === 'todos' ? events : events.filter(function (e) { return e.category === activeFilter; });

    // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
    if (filtered.length === 0) {
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      listEl.innerHTML = '<div class="empty-state">Nenhum evento encontrado nesta categoria no momento.</div>';
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return;
    // Fecha o bloco de código iniciado anteriormente.
    }

    // Todo conteúdo vindo de dados (título, local, descrição) passa por
    // escapeHtml antes de entrar no innerHTML — evita que um texto com
    // < ou > vire HTML/script executado na página.
    // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
    listEl.innerHTML = filtered.map(function (e) {
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var badge = formatBadge(e.date);
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var adminBtns = isAdmin()
        // Atribui o valor à variável ou propriedade indicada.
        ? '<div class="event-admin-row"><button class="btn-danger-text" data-del="' + e.id + '" type="button"><svg class="icon icon-14"><use href="#i-trash"/></svg> Remover evento</button></div>'
        // Executa esta instrução dentro da lógica da função.
        : '';
      // Encerra a função e devolve o valor indicado para quem a chamou.
      return '' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '<div class="event-card">' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '  <div class="event-date"><span class="day">' + badge.day + '</span><span class="month">' + badge.month + '</span></div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '  <div class="event-body">' +
        // Combina condições lógicas: && exige que ambas sejam verdadeiras; || aceita pelo menos uma verdadeira.
        '    <div class="event-cat">' + (CAT_LABEL[e.category] || e.category) + '</div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '    <div class="event-title">' + escapeHtml(e.title) + '</div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '    <div class="event-meta">' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '      <span><svg class="icon icon-14"><use href="#i-clock"/></svg>' + escapeHtml(e.time) + '</span>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '      <span><svg class="icon icon-14"><use href="#i-pin"/></svg>' + escapeHtml(e.location) + '</span>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '    </div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '    <div class="event-desc">' + escapeHtml(e.desc) + '</div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        adminBtns +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '  </div>' +
        // É parte da lista, objeto ou texto HTML que está sendo montado nesta seção.
        '</div>';
    // Fecha o bloco de código iniciado anteriormente.
    }).join('');

    // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
    listEl.querySelectorAll('[data-del]').forEach(function (btn) {
      // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
      btn.addEventListener('click', function () {
        // Declara uma variável: um espaço nomeado onde o código guarda um valor.
        var alvo = events.find(function (e) { return String(e.id) === btn.dataset.del; });
        // Declara uma variável: um espaço nomeado onde o código guarda um valor.
        var titulo = alvo ? alvo.title : 'este evento';
        // Confirmação antes de apagar — ação irreversível.
        // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
        if (!window.confirm('Remover "' + titulo + '" da agenda? Essa ação não pode ser desfeita.')) return;
        // Acessa os atributos personalizados do HTML que começam com data-.
        events = events.filter(function (e) { return String(e.id) !== btn.dataset.del; });
        // Executa esta instrução dentro da lógica da função.
        saveEvents(events);
        // Executa esta instrução dentro da lógica da função.
        render();
      // Fecha o bloco de código iniciado anteriormente.
      });
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var filterRow = document.getElementById('eventFilterRow');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (filterRow) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    filterRow.addEventListener('click', function (ev) {
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var btn = ev.target.closest('.filter-btn');
      // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
      if (!btn) return;
      // Acessa os atributos personalizados do HTML que começam com data-.
      activeFilter = btn.dataset.filter;
      // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
      filterRow.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      // Executa esta instrução dentro da lógica da função.
      render();
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var addForm = document.getElementById('addEventForm');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (addForm) {
    // Busca todos os elementos do HTML que correspondem ao seletor CSS informado.
    addForm.querySelectorAll('input, select, textarea').forEach(function (el) {
      // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
      el.addEventListener('input', function () { el.closest('.field').classList.remove('has-error'); });
    // Fecha o bloco de código iniciado anteriormente.
    });

    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    addForm.addEventListener('submit', function (ev) {
      // Cancela o comportamento padrão do navegador, por exemplo, enviar o formulário e recarregar a página.
      ev.preventDefault();
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var title = document.getElementById('evtTitle');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var category = document.getElementById('evtCategory');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var date = document.getElementById('evtDate');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var time = document.getElementById('evtTime');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var location = document.getElementById('evtLocation');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var desc = document.getElementById('evtDesc');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var statusBox = document.getElementById('adminFormStatus');
      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var submitBtn = addForm.querySelector('button[type="submit"]');

      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var valid = true;
      // Executa a função fornecida uma vez para cada item do array; não cria outro array.
      [title, date, time, location, desc].forEach(function (field) {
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
        statusBox.className = 'form-status error show';
        // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
        statusBox.innerHTML = '<svg class="icon"><use href="#i-alert-circle"/></svg><span>Preencha todos os campos obrigatórios destacados antes de publicar.</span>';
        // Encerra a função e devolve o valor indicado para quem a chamou.
        return;
      // Fecha o bloco de código iniciado anteriormente.
      }

      // Declara uma variável: um espaço nomeado onde o código guarda um valor.
      var originalLabel = submitBtn.innerHTML;
      // Desativa ou reativa o botão/campo para impedir ou permitir interação.
      submitBtn.disabled = true;
      // Altera o texto interno do elemento sem interpretar tags HTML.
      submitBtn.textContent = 'Publicando…';

      // Adiciona um novo elemento ao final do array.
      events.push({
        // Obtém a quantidade de milissegundos desde 1º de janeiro de 1970; aqui serve como identificador numérico.
        id: Date.now(),
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        title: title.value.trim(),
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        category: category.value,
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        date: date.value,
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        time: time.value,
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        location: location.value.trim(),
        // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
        desc: desc.value.trim()
      // Fecha o bloco de código iniciado anteriormente.
      });
      // Executa esta instrução dentro da lógica da função.
      saveEvents(events);
      // Restaura os campos do formulário aos valores iniciais.
      addForm.reset();
      // Lê ou utiliza o valor atual digitado/selecionado no campo do formulário.
      category.value = 'pastoral';

      // Atribui o valor à variável ou propriedade indicada.
      statusBox.className = 'form-status success show';
      // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
      statusBox.innerHTML = '<svg class="icon"><use href="#i-check-circle"/></svg><span>Evento publicado com sucesso na agenda da paróquia.</span>';
      // Executa esta instrução dentro da lógica da função.
      render();

      // Agenda a execução de uma função depois do tempo indicado em milissegundos.
      setTimeout(function () {
        // Desativa ou reativa o botão/campo para impedir ou permitir interação.
        submitBtn.disabled = false;
        // Substitui o conteúdo interno do elemento interpretando o texto como HTML.
        submitBtn.innerHTML = originalLabel;
        // Remove o elemento da página.
        statusBox.classList.remove('show');
      // Fecha o bloco de código iniciado anteriormente.
      }, 1400);
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Declara uma variável: um espaço nomeado onde o código guarda um valor.
  var logoutBtn = document.getElementById('logoutBtnEvt');
  // Testa uma condição. O bloco seguinte só é executado quando ela é verdadeira.
  if (logoutBtn) {
    // Registra um ouvinte: quando o evento indicado acontecer, a função será executada.
    logoutBtn.addEventListener('click', function () {
      // Apaga do armazenamento local o valor associado à chave informada.
      localStorage.removeItem(ADMIN_KEY);
      // Executa esta instrução dentro da lógica da função.
      renderAuthArea();
      // Executa esta instrução dentro da lógica da função.
      render();
    // Fecha o bloco de código iniciado anteriormente.
    });
  // Fecha o bloco de código iniciado anteriormente.
  }

  // Executa esta instrução dentro da lógica da função.
  renderAuthArea();
  // Executa esta instrução dentro da lógica da função.
  render();
// Fecha o bloco de código iniciado anteriormente.
});
