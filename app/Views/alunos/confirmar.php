<h1>Excluir <?= e($aluno['nome']) ?>?</h1>
<p>A exclusão também remove os planos vinculados.</p>
<form action="<?= e(url('/alunos/excluir')) ?>" method="post" class="acoes">
 <?php token(); botao('Cancelar','/alunos','secundario'); ?>
 <input type="hidden" name="id" value="<?= (int)$aluno['id'] ?>">
 <input type="hidden" name="confirmar" value="sim">
 <?php botao('Confirmar exclusão',null,'perigo','Excluindo…'); ?>
</form>
