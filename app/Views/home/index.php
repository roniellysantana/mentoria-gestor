<div class="cabecalho"><div>
 <span class="rotulo">Visão geral</span><h1>Olá, <?= e(explode(' ',Auth::usuario()['nome'])[0]) ?></h1>
 <p><?= gestor()?'Acompanhe as metas e as ações da sua mentoria.':'Confira suas tarefas e os prazos desta quinzena.' ?></p>
</div></div>
<?php if (gestor()): ?>
<div class="grade tres">
 <?php cartao('Alunos ativos',(string)$ativos,'Ver todos os alunos','/alunos');
 cartao('Metas dos alunos ativos',$metas.' sessões','Total por semana','/alunos');
 cartao('Planos registrados',(string)$total,'Consultar histórico','/relatorios'); ?>
</div>
<?php endif; ?>
<section class="cartao pilha">
 <h2>Acesso rápido</h2>
 <div class="grade tres">
 <?php if (gestor()): botao('Gerenciar alunos','/alunos'); botao('Cadastrar aluno','/alunos/criar','secundario'); endif;
 botao(gestor()?'Planos de ação':'Meu plano de ação','/relatorios',gestor()?'secundario':''); ?>
 </div>
 <div class="acoes"><a class="interativo" href="<?= e(url('/concursos')) ?>">Concursos</a>
 <a class="interativo" href="<?= e(url('/disciplinas')) ?>">Disciplinas</a></div>
</section>
