# Protótipo do MentoriaGestor

[Abrir o arquivo de desenho no Figma](https://www.figma.com/design/fE8QWUawkPWi9M2EDQjDi3) · [Baixar a simulação navegável](https://github.com/roniellysantana/mentoria-gestor/raw/refs/heads/web-iii-entrega-1/docs/prototipo/prototipo.html)

O desenho contém wireframes, estilos e componentes. A simulação local tem 22 telas e estados com dados fictícios. A navegação no Figma ainda requer validação no editor. Baixe o HTML e abra no navegador. Os campos simulam entradas predefinidas. Na aplicação PHP, o usuário pode preencher e salvar os formulários.

## Percursos

- Computador — Entrar, Gerenciar alunos, Editar Ana Lima, Salvar alterações, Corrigir meta, Salvar alterações. A confirmação mostra 15 sessões. Em Alunos, teste também Cadastrar aluno.
- Celular — Editar, Salvar alterações e conferir a nova meta.
- Mentor — Consultar histórico, Reaproveitar pendência, Salvar plano e Ver histórico.
- Aluna — Marcar como concluída e Desfazer conclusão.

| Problema observado | Heurística | Mudança na interface |
| --- | --- | --- |
| P1. Ações distantes do nome na tabela | H7. Eficiência | Busca, lista e cartões no celular |
| P2. Erro de preenchimento longe do campo | H9. Recuperação | Mensagem junto à meta e foco visível |
| P3. Falta de confirmação do envio | H1. Visibilidade | Espera, bloqueio do botão e confirmação |
| P4. Limite do anexo oculto | H5. Prevenção | Edição com o limite ao lado dos dois arquivos |
| P5. Exclusão genérica | H5. Prevenção | Confirmação pelo nome, opção de cancelar |
| P6. Contraste do botão de edição | H4. Padrões | Fundo mais escuro no botão Editar |

Para texto branco, os contrastes calculados de #1F3C5B, #854F00 e #A42624 são 11,32, 6,74 e 7,29 para 1. A ordem de foco acompanha a leitura. No cadastro, usar nome, e-mail, telefone, concurso, meta, data, plano e ações. A edição inclui situação e dois anexos antes das ações.

## Montagem no editor

O [plugin local](./figma) cria pranchetas editáveis com as ligações do fluxo. O código não usa rede. A estrutura de navegação foi verificada em uma simulação da API. A execução nativa depende do editor de desktop.

1. Abra o arquivo da equipe pessoal no Figma para desktop. Confira se já existe a prancheta **01 • Entrar**. Se ela já estiver ligada ao painel, use a apresentação diretamente.
2. Se a prancheta não existir, em **Plugins > Desenvolvimento > Importar plugin do manifesto**, escolha o arquivo `figma/manifest.json` da cópia extraída. Mantenha o `code.js` na mesma pasta.
3. Se o editor solicitar um identificador próprio, crie um plugin de desenvolvimento para Figma Design, sem interface. Use o manifesto gerado pelo Figma e substitua o `code.js` gerado pela cópia do projeto.
4. Execute o plugin na página do projeto. Ele posiciona o novo conjunto ao lado do conteúdo anterior. Se aparecer um quadro de revisão, confira na aba Protótipo as ligações indicadas.
5. Apresente **01 • Entrar** e valide o percurso até **08 • Alteração salva**. Há três outras entradas em **14 • Histórico quinzenal**, **18 • Alunos no celular** e **21 • Minhas ações**.
6. Copie o link da apresentação com permissão de visualização para o avaliador. Confira a abertura fora da conta de edição.
