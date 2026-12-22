export function editarAcoes() {
  const form = document.querySelector('[data-plano]');
  if (!form) return;
  const itens = form.querySelector('[data-acoes]');
  const adicionar = form.querySelector('[data-adicionar]');
  adicionar.hidden = false;
  function numerar() {
    [...itens.children].forEach((item,i) => {
      item.querySelector('legend').textContent = 'Ação ' + (i + 1);
      item.querySelector('[data-remover]').hidden = itens.children.length === 1;
      item.querySelectorAll('.campo').forEach((grupo,j) => {
        const input = grupo.querySelector('input');
        input.id = (j ? 'prazo-' : 'acao-') + i;
        input.name = 'acoes[' + i + '][' + (j ? 'prazo' : 'descricao') + ']';
        grupo.querySelector('label').htmlFor = input.id;
        grupo.querySelector('span').id = 'erro-' + input.id;
        input.setAttribute('aria-describedby','erro-' + input.id);
      });
    });
  }
  adicionar.addEventListener('click',() => {
    const novo = itens.firstElementChild.cloneNode(true);
    novo.querySelectorAll('input').forEach(input => {
      input.value = '';
      input.setAttribute('aria-invalid','false');
      input.setCustomValidity('');
    });
    novo.querySelectorAll('span').forEach(s => s.textContent = '');
    itens.append(novo);
    numerar();
    novo.querySelector('input').focus();
  });
  itens.addEventListener('click',e => {
    if (e.target.closest('[data-remover]') && itens.children.length > 1) {
      e.target.closest('[data-acao]').remove();
      numerar();
      adicionar.focus();
    }
  });
  numerar();
}
