<div><span class="rotulo"><?= e($aluno['nome']) ?></span><h1>Criar plano de ação</h1>
 <p><?= e($aluno['concurso_alvo']) ?> · Próxima quinzena</p></div>
<form method="post" action="<?= e(url('/planos/salvar?aluno='.(int)$aluno['id'])) ?>" class="cartao pilha" data-plano>
 <?php token(); resumo($erros); ?>
 <div class="grade tres">
 <?php foreach (['relatorio'=>'Relatório de origem','inicio'=>'Início','fim'=>'Fim'] as $k=>$nome)
   campo($k,$nome,'date',$dados[$k],$erros,['required'=>true]); ?>
 </div>
 <?php campo('sintese','Síntese do relatório (opcional)','textarea',$dados['sintese'],$erros,['maxlength'=>1000]); ?>
 <div data-acoes class="pilha">
 <?php foreach ($dados['acoes'] as $i=>$a): ?>
   <fieldset class="grade" data-acao>
    <legend>Ação <?= $i+1 ?></legend>
    <?php campo('acao-'.$i,'O que fazer','text',$a['descricao'],$erros,['name'=>"acoes[$i][descricao]",'maxlength'=>300,'required'=>true]);
    campo('prazo-'.$i,'Prazo da ação','date',$a['prazo'],$erros,['name'=>"acoes[$i][prazo]",'required'=>true]); ?>
    <button type="button" class="botao perigo" data-remover hidden>Remover ação</button>
   </fieldset>
 <?php endforeach; ?>
 </div>
 <div class="acoes">
  <button class="botao secundario" type="button" data-adicionar hidden>Adicionar ação</button>
  <?php botao('Salvar plano'); botao('Cancelar','/planos?aluno='.(int)$aluno['id'],'secundario'); ?>
 </div>
</form>
