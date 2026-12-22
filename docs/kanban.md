# Quadro de tarefas da Entrega 1

**Ronielly Santana Coelho · Trabalho individual · 22 de dezembro de 2026**

| A fazer | Em andamento | Concluído |
| --- | --- | --- |
| Teste com leitor de tela e zoom de 200% | Conferência da navegação e do compartilhamento no Figma | Inspeção de Web II, seis problemas identificados e nove histórias priorizadas |
| Avaliação com usuários da mentoria | Validação manual complementar de acessibilidade (#4) | Implementação das nove histórias, testes em Chromium, documentação e capturas |

## Histórias, implementação e evidências

Os links à esquerda abrem as Issues com os critérios de aceite. A situação refere-se à branch de Web III antes da integração à principal.

| História | Prioridade | Situação da implementação | Evidência |
| --- | --- | --- | --- |
| [#1 Buscar o aluno no celular](https://github.com/roniellysantana/mentoria-gestor/issues/1) | Alta | Implementada e testada | [360 px](./testes/capturas/alunos-360.png) |
| [#2 Corrigir erros junto ao campo](https://github.com/roniellysantana/mentoria-gestor/issues/2) | Alta | Implementada e testada | [360 px](./testes/capturas/erro-meta-360.png) |
| [#3 Indicar espera e evitar reenvio](https://github.com/roniellysantana/mentoria-gestor/issues/3) | Alta | Implementada e testada | [768 px](./testes/capturas/cadastro-768.png) |
| [#4 Contraste, rótulos e teclado](https://github.com/roniellysantana/mentoria-gestor/issues/4) | Alta | Validação manual parcial | [360 px](./testes/capturas/login-360.png) |
| [#5 Validar e manter PDFs](https://github.com/roniellysantana/mentoria-gestor/issues/5) | Média | Implementada e testada | [1280 px](./testes/capturas/edicao-1280.png) |
| [#6 Confirmar exclusão pelo nome](https://github.com/roniellysantana/mentoria-gestor/issues/6) | Média | Implementada e testada | [768 px](./testes/capturas/alunos-768.png) |
| [#7 Criar plano após o relatório](https://github.com/roniellysantana/mentoria-gestor/issues/7) | Alta | Implementada e testada | [768 px](./testes/capturas/novo-plano-768.png) |
| [#8 Consultar e concluir as próprias ações](https://github.com/roniellysantana/mentoria-gestor/issues/8) | Alta | Implementada e testada | [360 px](./testes/capturas/minhas-acoes-360.png) |
| [#9 Preservar histórico e reaproveitar pendências](https://github.com/roniellysantana/mentoria-gestor/issues/9) | Alta | Implementada e testada | [1280 px](./testes/capturas/historico-1280.png) |

### Histórico de execução

- [Desenho e protótipo](https://github.com/roniellysantana/mentoria-gestor/commit/ee84b37bc8ae685748b6df7288f78f358f06b6a4) com [documentação dos percursos](./prototipo/README.md).
- [Banco e dados fictícios para os planos](https://github.com/roniellysantana/mentoria-gestor/commit/1e34c1dd5b0090b2be167ee5fd5f0308cca41307) para as histórias 7 a 9.
- [Interface e fluxos em PHP](https://github.com/roniellysantana/mentoria-gestor/commit/3af157a36348074fd2ec8138dd2ca6036c842333) para as histórias 1 a 9.
- [Correção do foco e do clique na edição](https://github.com/roniellysantana/mentoria-gestor/commit/8c5b9d14390defa2281184202fd6d9adad3ce536) para as histórias 2 e 4.
- [Testes concluídos no GitHub Actions](https://github.com/roniellysantana/mentoria-gestor/actions/runs/51193217827) e [checklist com capturas de todas as telas](./testes/README.md).

Uma história é considerada implementada quando o fluxo funciona no ambiente de demonstração, há evidência dos critérios exercitados e estão documentadas as verificações manuais restantes.
