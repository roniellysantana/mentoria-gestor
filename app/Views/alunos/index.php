<div class="cabecalho">
 <div><span class="rotulo">Mentoria</span><h1>Alunos</h1><p>Consulte as metas e os planos de cada aluno.</p></div>
 <?php botao('Cadastrar aluno','/alunos/criar'); ?>
</div>
<section class="cartao pilha" aria-label="Lista de alunos">
 <div class="cabecalho">
  <div class="campo busca"><label for="busca">Buscar por nome</label><input type="search" id="busca" placeholder="Digite o nome do aluno" data-busca></div>
  <button type="button" class="botao secundario" data-limpar>Limpar busca</button>
  <span role="status" data-contagem><?= count($alunos) ?> registro(s)</span>
 </div>
 <div class="colunas linha" aria-hidden="true"><span>Aluno</span><span>Concurso</span><span>Plano</span><span>Meta semanal</span><span>Situação</span><span>Ações</span></div>
 <div>
 <?php foreach ($alunos as $a): $id=(int)$a['id']; ?>
 <article class="linha aluno" data-aluno="<?= e($a['nome']) ?>">
   <h2><?= e($a['nome']) ?></h2>
   <span><span class="so-mobile">Concurso · </span><?= e($a['concurso_alvo']) ?></span>
   <span><span class="so-mobile">Plano · </span><?= e(ucfirst($a['plano'])) ?></span>
   <span><?= (int)$a['meta_semanal_sessoes'] ?> sessões<span class="so-mobile"> por semana</span></span>
   <span class="selo <?= $a['status']==='ativo'?'':'pendente' ?>"><?= e(ucfirst($a['status'])) ?></span>
   <div class="acoes">
     <?php botao('Editar','/alunos/editar?id='.$id,'editar'); botao('Planos','/planos?aluno='.$id,'secundario'); ?>
     <form action="<?= e(url('/alunos/excluir')) ?>" method="post" data-excluir="<?= e($a['nome']) ?>">
       <?php token(); ?><input type="hidden" name="id" value="<?= $id ?>">
       <?php botao('Excluir',null,'perigo','Excluindo…'); ?>
     </form>
   </div>
 </article>
 <?php endforeach; ?>
 </div>
 <p data-vazio <?= $alunos?'hidden':'' ?>><?= $alunos?'Nenhum aluno encontrado. Confira o nome ou limpe a busca.':'Nenhum aluno cadastrado.' ?></p>
</section>
<dialog id="exclusao" aria-labelledby="confirmacao">
 <h2 id="confirmacao">Confirmar exclusão</h2><p>Esta ação remove o cadastro e seus planos de ação.</p>
 <div class="acoes"><button class="botao secundario" data-cancelar type="button" autofocus>Cancelar</button>
 <button class="botao perigo" data-confirmar type="button">Confirmar exclusão</button></div>
</dialog>
