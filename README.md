# MentoriaGestor

**Projeto e Implementação de Sistemas para Web III · UNIVASF · ADS**

Entrega 1 — Planejamento e interface responsiva. Trabalho individual de Ronielly Santana Coelho.

[Abrir a versão de Web III](https://github.com/roniellysantana/mentoria-gestor/tree/web-iii-entrega-1) · [Histórias e prioridades](./docs/kanban.md) · [Protótipo](./docs/prototipo/README.md) · [Testes e acessibilidade](./docs/testes/README.md) · [Versão de Web II](https://github.com/roniellysantana/mentoria-gestor/tree/0a08bee663157fb9086358c2f543d9a01e676bb7)

## Que problema o sistema resolve?

Depois de cada relatório, o mentor combina ações com o aluno. Na versão de Web II, o cadastro mostrava somente o último PDF anexado. Ficava difícil descobrir quais orientações da quinzena anterior o aluno conseguiu seguir.

Nesta versão, a equipe pode buscar um aluno, conferir sua meta e registrar um plano com ações e prazos. O aluno consulta o próprio histórico, marca tarefas e anota dificuldades. Na análise seguinte, o mentor pode reaproveitar uma pendência sem apagar o registro anterior.

| Perfil | O que experimentar |
| --- | --- |
| Mentor e administrador | Cadastrar e editar alunos, alterar metas, anexar edital e plano em PDF, consultar o histórico e criar planos |
| Aluno com matrícula vinculada | Ver as próprias tarefas, marcar ou desfazer a conclusão e registrar observações |

## Como executar em uma base local de demonstração

Use PHP 8.3 com PDO MySQL, mbstring e fileinfo, MySQL 8, Git e um navegador atualizado. A aplicação usa MVC, HTML5, CSS e módulos JavaScript. Não é necessário instalar dependências de Node para usar o sistema.

1. Baixe a branch de Web III. Abra o terminal na pasta do projeto.

```bash
git clone --branch web-iii-entrega-1 https://github.com/roniellysantana/mentoria-gestor.git
cd mentoria-gestor
```

2. Use uma instância local limpa do MySQL. Na raiz do projeto, abra o cliente com uma conta autorizada a criar o banco. Dentro dele, execute os dois scripts na ordem indicada.

```bash
mysql -u root -p
```

```sql
SOURCE database/mentoria_gestor.sql
USE mentoria_gestor;
SOURCE database/planos.sql
EXIT
```

3. O arquivo [config/database.php](./config/database.php) lê as variáveis do processo PHP. Os valores locais padrão são `localhost`, `mentoria_gestor`, `root` e senha vazia. Ajuste `DB_HOST`, `DB_NAME`, `DB_USER` e `DB_PASS` de acordo com o ambiente. Se o MySQL exigir senha, confira um dos exemplos abaixo. Não publique credenciais no repositório.

**PowerShell no Windows**

```powershell
$env:DB_PASS = Read-Host "Senha do banco" -MaskInput
```

O parâmetro `-MaskInput` requer PowerShell 7.1 ou superior. Em versões anteriores, defina a variável de ambiente na sessão antes de iniciar o PHP.

**Bash**

```bash
read -rs -p 'Senha do banco: ' DB_PASS
export DB_PASS
```

4. Carregue os dados fictícios e inicie o servidor. O primeiro comando só funciona em uma base sem usuários nem alunos. Guarde a senha de teste exibida no terminal. O segundo comando precisa de permissão para gravar em `public/uploads`.

```bash
php bin/demonstracao.php
php -d post_max_size=14M -d upload_max_filesize=6M -S 127.0.0.1:8091 -t public bin/servidor.php
```

5. Abra [a tela de entrada](http://127.0.0.1:8091/login). As três contas fictícias usam a senha gerada no passo anterior. Encerre cada sessão em **Sair** antes de trocar de perfil.

| Conta | Cenário |
| --- | --- |
| lia@example.org | Mentora com acesso à gestão da turma |
| ana@example.org | Aluna com dois planos em dezembro de 2026 |
| bruno@example.org | Aluno com matrícula própria e sem planos |

## Roteiro da demonstração

1. Entre como Lia. Em **Gerenciar alunos**, busque Ana. Tente salvar a meta zero. Corrija para 15 e confira a confirmação na lista.
2. Em **Planos**, compare as duas quinzenas. No relatório de 15/12, duas das três ações já foram concluídas.
3. Selecione **Reaproveitar pendência**, use o prazo de 10/01/2027 e salve. A nova quinzena aparecerá antes das anteriores. O item original continuará pendente no plano de dezembro.
4. Entre como Ana e abra **Meu plano de ação**. Marque a atividade, escreva uma observação e selecione **Salvar progresso**. Volte como Lia para conferir o resultado.
5. Acesse como Bruno. A lista estará vazia porque ele ainda não recebeu um plano.

## Onde está cada parte

- [Componentes de interface](./app/Views/componentes.php) e [CSS responsivo](./public/css/style.css) usados nas telas PHP.
- [Módulos JavaScript](./public/js) para busca, confirmação, validação, estados do envio e ações dinâmicas.
- [Controladores PHP](./app/Controllers) para revalidação e [modelos](./app/Models) para persistência com PDO.
- [Esquema complementar](./database/planos.sql) com vínculos entre contas e matrículas, planos por relatório e ações com prazo, data de conclusão e observação.
- [Teste de integração](./tests/entrega.cjs) executado em uma base descartável pelo [GitHub Actions](./.github/workflows/web-iii.yml).

## Limites desta etapa

O relatório é identificado pela data e por uma síntese opcional digitadas pelo mentor. A quinzena sugerida começa no dia seguinte ao relatório e pode ser ajustada. O anexo em PDF do cadastro continua disponível separadamente. Cada plano estruturado mantém suas próprias ações.

O cadastro de um aluno ainda não cria credenciais de acesso. Os vínculos da demonstração são preparados pelo script local. Concursos e disciplinas conservam telas informativas. A associação de contas pela interface, a integração com relatórios completos e a gestão privada dos anexos ficam para a evolução do projeto. Use somente dados fictícios nesta demonstração local.
