<div class="cabecalho">
 <div><span class="rotulo">Alunos</span><h1><?= e($title) ?></h1>
 <p><?= $editar ? e($dados['nome'].' · '.$dados['concurso_alvo']) : 'Informe os dados da nova matrícula.' ?></p></div>
</div>
<form class="cartao pilha" method="post" enctype="multipart/form-data" action="<?= e(url($editar?'/alunos/atualizar':'/alunos/salvar')) ?>">
 <?php token(); resumo($erros); ?>
 <div class="grade">
 <?php
 $ob=['required'=>true]; $texto=$ob+['maxlength'=>150];
 campo('nome','Nome','text',$dados['nome']??'',$erros,$texto+['autocomplete'=>'name']);
 campo('email','E-mail','email',$dados['email']??'',$erros,$texto+['autocomplete'=>'email']);
 campo('telefone','Telefone (opcional)','tel',$dados['telefone']??'',$erros,['maxlength'=>20,'autocomplete'=>'tel']);
 campo('concurso_alvo','Concurso-alvo','text',$dados['concurso_alvo']??'',$erros,$texto);
 campo('meta_semanal_sessoes','Meta semanal de sessões','number',$dados['meta_semanal_sessoes']??'',$erros,$ob+['min'=>1,'max'=>4294967295,'step'=>1,'inputmode'=>'numeric']);
 campo('data_inicio','Início da mentoria','date',$dados['data_inicio']??'',$erros,$ob);
 campo('plano','Plano','select',$dados['plano']??'',$erros,$ob,[''=>'Selecione','trimestral'=>'Trimestral','semestral'=>'Semestral','anual'=>'Anual']);
 if ($editar):
    campo('status','Situação','select',$dados['status'],$erros,$ob,['ativo'=>'Ativo','inativo'=>'Inativo']); ?>
    <input type="hidden" name="id" value="<?= (int)$dados['id'] ?>">
    <?php foreach (['edital'=>'Edital','plano_acao'=>'Plano de ação'] as $k=>$nome): ?>
      <div>
       <?php campo($k,$nome.' · PDF de até 5 MB (opcional)','file','',$erros,['accept'=>'.pdf,application/pdf']); ?>
       <?php if (!empty($dados[$k.'_arquivo'])): ?>
       <a class="interativo" href="<?= e(url('/uploads/'.rawurlencode($dados[$k.'_arquivo']))) ?>" target="_blank" rel="noopener">Ver <?= e($nome) ?> atual (nova aba)</a>
       <?php endif; ?>
      </div>
    <?php endforeach; endif; ?>
 </div>
 <div class="acoes"><?php botao($editar?'Salvar alterações':'Cadastrar aluno'); botao('Cancelar','/alunos','secundario'); ?></div>
</form>
