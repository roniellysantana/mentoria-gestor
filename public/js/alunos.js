export function busca() {
  const campo = document.querySelector('[data-busca]');
  if (!campo) return;
  const registros = [...document.querySelectorAll('[data-aluno]')];
  const normalizar = s => s.trim().normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR');
  function filtrar() {
    const termo = normalizar(campo.value);
    let total = 0;
    for (const linha of registros) {
      linha.hidden = !normalizar(linha.dataset.aluno).includes(termo);
      if (!linha.hidden) total++;
    }
    document.querySelector('[data-contagem]').textContent = total === 1 ? '1 aluno' : total + ' alunos';
    document.querySelector('[data-vazio]').hidden = total > 0;
  }
  campo.addEventListener('input',filtrar);
  document.querySelector('[data-limpar]').addEventListener('click',() => {
    campo.value = '';
    filtrar();
    campo.focus();
  });
  filtrar();
}

export function dialogo() {
  const caixa = document.querySelector('#exclusao');
  if (!caixa?.showModal) return null;
  let atual;
  caixa.querySelector('[data-cancelar]').addEventListener('click',() => caixa.close());
  caixa.addEventListener('close',() => atual?.querySelector('button')?.focus());
  caixa.querySelector('[data-confirmar]').addEventListener('click',() => {
    const confirmar = document.createElement('input');
    Object.assign(confirmar,{name:'confirmar',type:'hidden',value:'sim'});
    confirmar.dataset.gerado = '1';
    atual.append(confirmar);
    caixa.close();
    atual.requestSubmit();
  });
  return form => {
    atual = form;
    caixa.querySelector('h2').textContent = 'Excluir ' + form.dataset.excluir + '?';
    caixa.showModal();
    caixa.querySelector('[data-cancelar]').focus();
  };
}
