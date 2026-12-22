# Testes da Entrega 1

O [GitHub Actions](https://github.com/roniellysantana/mentoria-gestor/actions/runs/51193217827) executou o [roteiro Playwright](../../tests/entrega.cjs) no Chromium com PHP 8.3 e MySQL em uma instância descartável do Ubuntu 24.04. A [versão testada](https://github.com/roniellysantana/mentoria-gestor/commit/8c5b9d14390defa2281184202fd6d9adad3ce536) passou pelo roteiro. A demonstração usa nomes, contas e informações de estudo fictícios.

[Abrir os resultados registrados](./resultados.txt) · [Conferir a configuração do ambiente](../../.github/workflows/web-iii.yml)

## Capturas das telas PHP

Selecione uma largura para abrir a captura completa. Cada combinação foi verificada quanto a rolagem horizontal, título principal único, rótulos e regras selecionadas do axe. As imagens mostram o sistema durante o teste.

| Tela | Celular | Tablet | Computador |
| --- | --- | --- | --- |
| Acesso | [360 px](./capturas/login-360.png) | [768 px](./capturas/login-768.png) | [1280 px](./capturas/login-1280.png) |
| Painel da mentora | [360 px](./capturas/painel-360.png) | [768 px](./capturas/painel-768.png) | [1280 px](./capturas/painel-1280.png) |
| Busca e lista de alunos | [360 px](./capturas/alunos-360.png) | [768 px](./capturas/alunos-768.png) | [1280 px](./capturas/alunos-1280.png) |
| Cadastro de aluno | [360 px](./capturas/cadastro-360.png) | [768 px](./capturas/cadastro-768.png) | [1280 px](./capturas/cadastro-1280.png) |
| Edição e anexos | [360 px](./capturas/edicao-360.png) | [768 px](./capturas/edicao-768.png) | [1280 px](./capturas/edicao-1280.png) |
| Histórico de planos | [360 px](./capturas/historico-360.png) | [768 px](./capturas/historico-768.png) | [1280 px](./capturas/historico-1280.png) |
| Definição de tarefas e prazos | [360 px](./capturas/novo-plano-360.png) | [768 px](./capturas/novo-plano-768.png) | [1280 px](./capturas/novo-plano-1280.png) |
| Plano da aluna | [360 px](./capturas/minhas-acoes-360.png) | [768 px](./capturas/minhas-acoes-768.png) | [1280 px](./capturas/minhas-acoes-1280.png) |

A [meta de zero sessões](./capturas/erro-meta-360.png) mostra o estado de erro. O foco volta ao campo que precisa de correção.

## Checklist de acessibilidade

- [x] A largura do conteúdo coube na área visível em 24 combinações de tela e largura.
- [x] Cada tela tinha um título principal e controles com rótulos. O axe conferiu nomes de links e botões, valores ARIA e identificadores usados em associações ARIA.
- [x] A verificação de contraste do axe não apontou violações nas telas analisadas. Os três pares da paleta estão em [Protótipo](../prototipo/README.md).
- [x] Na entrada, Tab e Shift+Tab alcançaram o e-mail com foco visível. O envio inválido direcionou o foco para a meta. O diálogo de exclusão iniciou em Cancelar e Escape devolveu o foco ao botão de origem.
- [ ] Conferir com leitor de tela a leitura do aviso de espera, do primeiro erro e do sucesso. Navegar com zoom de 200% e repetir o fluxo inteiro usando apenas teclado.

A automação cobre os cenários descritos. A avaliação com pessoas usuárias e a escuta com tecnologia assistiva ainda precisam ser realizadas.

## Cenários funcionais concluídos

| Histórias | Verificação realizada |
| --- | --- |
| #1 e #6 | Filtrar por parte do nome, limpar a busca, exibir o estado vazio, cancelar a exclusão de Ana e excluir somente o cadastro fictício criado durante o teste |
| #2, #3 e #4 | Corrigir a meta, manter dados após e-mail duplicado, confirmar o aviso de espera, bloquear um segundo envio e observar mensagens de retorno |
| #5 | Bloquear arquivo de 6 MB, anexar PDF válido e preservar o documento ao salvar novamente sem novo arquivo |
| #7 e #9 | Copiar uma pendência, rejeitar prazo fora do período, incluir outra ação e manter os dois planos anteriores |
| #8 | Marcar, comentar e desmarcar uma ação. Acessar com outra conta de aluno e verificar que os registros de Ana não aparecem e que a gestão da turma fica restrita |

O protótipo HTML também foi aberto em navegador. O teste conferiu os 22 estados carregados e percorreu a entrada, a visualização da aluna e a conclusão de uma tarefa. Essa verificação se refere ao HTML. O arquivo do Figma precisa de conferência própria.

## Como repetir os testes

Use uma cópia descartável da aplicação e um banco de demonstração vazio. O roteiro altera e exclui registros de teste. Siga o README da raiz até a importação dos dois scripts SQL. No Bash, defina as credenciais do banco e execute os comandos abaixo na mesma sessão.

```bash
export DEMO_PASSWORD="$(openssl rand -hex 12)"
php bin/demonstracao.php
npm install --no-save --no-audit --no-fund playwright@1.56.1 axe-core@4.10.3
npx playwright install --with-deps chromium
php -d post_max_size=14M -d upload_max_filesize=6M -S 127.0.0.1:8091 -t public bin/servidor.php &
servidor=$!
trap 'kill "$servidor" 2>/dev/null || true' EXIT
curl --retry 5 --retry-connrefused -fsS http://127.0.0.1:8091/login -o /dev/null
node tests/entrega.cjs
kill "$servidor"
trap - EXIT
```

As capturas e o resumo ficam em `evidencias/`. Para repetir o teste, use outra base descartável vazia.
