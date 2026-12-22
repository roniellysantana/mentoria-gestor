<div><span class="rotulo">Relatórios quinzenais</span><h1>Planos de ação</h1>
 <p>Escolha um aluno para rever as tarefas e registrar a orientação da próxima quinzena.</p></div>
<div class="grade tres">
 <?php foreach ($alunos as $a) {
    cartao($a['concurso_alvo'],$a['nome'],'Consultar planos','/planos?aluno='.(int)$a['id']);
 } ?>
</div>
<?php if (!$alunos) aviso('Cadastre um aluno para elaborar o primeiro plano.'); botao('Cadastrar aluno','/alunos/criar'); ?>
