<div class="cabecalho">
 <div><span class="rotulo"><?= e($aluno['nome']) ?></span>
 <h1><?= gestor()?'Planos de ação':'Meu plano de ação' ?></h1>
 <p><?= e($aluno['concurso_alvo']) ?> · Histórico por relatório</p></div>
 <?php $link='/planos/criar?aluno='.(int)$aluno['id']; if (gestor()) botao('Criar plano de ação',$link); ?>
</div>
<?php if (!$planos) aviso('Ainda não há planos registrados para esta matrícula.'); ?>
<?php foreach ($planos as $i=>$p): $n=count($p['acoes']); ?>
<section class="cartao pilha">
 <div class="cabecalho">
  <div><h2><?= br($p['inicio']) ?> a <?= br($p['fim']) ?></h2><p>Relatório de <?= br($p['relatorio']) ?></p></div>
  <span class="selo"><?= $p['feitas'] ?> de <?= $n ?> concluídas</span>
 </div>
 <progress value="<?= $p['feitas'] ?>" max="<?= $n ?>" aria-label="Ações concluídas de <?= br($p['inicio']) ?>"></progress>
 <?php if ($p['sintese']!==''): ?><p><?= e($p['sintese']) ?></p><?php endif; ?>
 <?php foreach ($p['acoes'] as $a): $id=(int)$a['tarefa']; $feita=!empty($a['concluida_em']); ?>
 <article id="tarefa-<?= $id ?>" class="tarefa pilha">
  <div class="cabecalho"><div><h3><?= e($a['descricao']) ?></h3><span>Prazo de <?= br($a['prazo']) ?></span></div>
   <span class="selo <?= $feita?'':'pendente' ?>"><?= $feita?'Concluída em '.br($a['concluida_em']):'Pendente' ?></span></div>
  <?php if (gestor()): ?>
   <?php if ($a['observacao']!==''): ?><p>Observação do aluno · <?= e($a['observacao']) ?></p><?php endif; ?>
   <?php if (!$feita) botao('Reaproveitar pendência',$link.'&copiar='.$id,'secundario'); ?>
  <?php else: ?>
    <form class="pilha" method="post" action="<?= e(url('/planos/tarefa')) ?>">
      <?php token(); ?>
      <input type="hidden" name="tarefa" value="<?= $id ?>">
      <label class="check"><input type="checkbox" name="concluida" value="1" <?= $feita?'checked':'' ?>> Ação concluída</label>
      <?php campo('observacao-'.$id,'Observação (opcional)','text',$a['observacao'],[],['name'=>'observacao','maxlength'=>500]);
       botao('Salvar progresso'); ?>
    </form>
  <?php endif; ?>
 </article>
 <?php endforeach; ?>
</section>
<?php endforeach; ?>
