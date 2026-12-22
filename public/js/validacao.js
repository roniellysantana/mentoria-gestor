export function validarCampo(campo) {
  campo.setCustomValidity('');
  const v = campo.validity;
  const arquivo = campo.files?.[0];
  let motivo = '';
  if (v.badInput) motivo = 'Informe um valor válido.';
  else if (v.valueMissing || (campo.required && campo.type !== 'password' && !campo.value.trim())) motivo = 'Preencha este campo.';
  else if (v.typeMismatch) motivo = 'Informe um e-mail válido, como nome@exemplo.com.';
  else if (v.rangeUnderflow || v.rangeOverflow || v.stepMismatch) motivo = 'Informe pelo menos 1 sessão, em número inteiro.';
  else if (arquivo && (!/\.pdf$/i.test(arquivo.name) || (arquivo.type && arquivo.type !== 'application/pdf'))) motivo = 'Selecione um arquivo PDF.';
  else if (arquivo && arquivo.size > 5 * 1024 * 1024) motivo = 'O PDF deve ter até 5 MB.';
  else if (campo.form?.hasAttribute('data-plano')) {
    const {inicio, fim, relatorio} = campo.form.elements;
    if (campo === inicio && inicio.value < relatorio.value) motivo = 'O início deve ser igual ou posterior ao relatório.';
    if (campo === fim && fim.value < inicio.value) motivo = 'O fim deve ser igual ou posterior ao início.';
    if (campo.id.startsWith('prazo-') && ((inicio.value && campo.value < inicio.value) || (fim.value && campo.value > fim.value))) {
      motivo = 'Use uma data dentro do período do plano.';
    }
  }
  campo.setCustomValidity(motivo);
  const ok = campo.checkValidity();
  campo.setAttribute('aria-invalid', String(!ok));
  document.getElementById('erro-' + campo.id).textContent = motivo || campo.validationMessage;
  return ok;
}

export function prepararEnvio(form, confirmar) {
  form.noValidate = true;
  const ocupado = document.createElement('span');
  ocupado.className = 'estado';
  ocupado.setAttribute('role','status');
  form.append(ocupado);
  form.addEventListener('focusout', event => {
    // Um aviso entre pointerdown e click pode deslocar o botão antes do envio.
    // Ao passar o foco para o botão, deixe a validação a cargo de submit.
    if (event.relatedTarget?.closest('button, a')) return;
    if (event.target.matches('[data-campo]')) validarCampo(event.target);
  });
  form.addEventListener('input', event => {
    if (event.target.matches('[data-campo][aria-invalid="true"],input[type=file]')) validarCampo(event.target);
  });
  form.addEventListener('submit', event => {
    if (form.dataset.ocupado) return event.preventDefault();
    if (form.dataset.excluir && !form.querySelector('[name=confirmar]') && confirmar) {
      event.preventDefault();
      confirmar(form);
      return;
    }
    const erros = [...form.querySelectorAll('[data-campo]')].filter(campo => !validarCampo(campo));
    if (erros.length) {
      event.preventDefault();
      erros[0].focus();
      return;
    }
    const b = event.submitter || form.querySelector('button[type=submit]');
    form.dataset.ocupado = '1';
    if (b) {
      b.dataset.original = b.textContent;
      b.disabled = true;
      b.textContent = b.dataset.espera || 'Enviando…';
      ocupado.textContent = b.textContent;
    }
  });
}

export function restaurar() {
  for (const f of document.querySelectorAll('form[data-ocupado]')) {
    delete f.dataset.ocupado;
    f.querySelector('.estado').textContent = '';
    f.querySelector('[name=confirmar][data-gerado]')?.remove();
    for (const b of f.querySelectorAll('[data-original]')) {
      b.disabled = false;
      b.textContent = b.dataset.original;
    }
  }
}
