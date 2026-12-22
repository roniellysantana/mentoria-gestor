import {prepararEnvio, restaurar} from './validacao.js';
import {busca, dialogo} from './alunos.js';
import {editarAcoes} from './planos.js';

busca();
editarAcoes();
const confirmar = dialogo();
for (const form of document.forms) prepararEnvio(form, confirmar);
window.addEventListener('pageshow', restaurar);
document.querySelector('[aria-invalid="true"]')?.focus();
