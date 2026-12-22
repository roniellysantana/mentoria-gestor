# Protótipo do MentoriaGestor

[Abrir o arquivo de desenho no Figma](https://www.figma.com/design/fE8QWUawkPWi9M2EDQjDi3) · [Baixar a simulação navegável](./prototipo.html)

O desenho contém wireframes, estilos e componentes. As conexões de alta fidelidade estão disponíveis também na simulação local, com dados fictícios. Baixe o HTML e abra no navegador. Os campos simulam entradas predefinidas. A implementação PHP recebe dados reais de teste.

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

O diretório figma contém o código independente para o editor de desktop. Para criar as pranchetas em uma página vazia, use Plugins > Desenvolvimento > Importar plugin do manifesto e selecione figma/manifest.json. Se o editor pedir um identificador, crie um plugin local para Figma Design sem interface e substitua apenas o code.js gerado pela cópia incluída. Execute MentoriaGestor e abra a apresentação a partir de 01 • Entrar. Para as alternativas móveis, escolha 18 • Alunos no celular ou 21 • Minhas ações. O plugin gera nós editáveis e não acessa a rede. Confira as ligações e a permissão de visualização antes de compartilhar.
