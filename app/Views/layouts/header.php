<?php $usuario = Auth::usuario(); $flash = $_SESSION['aviso'] ?? null; unset($_SESSION['aviso']); ?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title ?? 'Início') ?> · MentoriaGestor</title>
  <link rel="stylesheet" href="<?= e(url('/css/style.css')) ?>">
  <script type="module" src="<?= e(url('/js/app.js')) ?>"></script>
</head>
<body>
<a class="pular" href="#conteudo">Ir ao conteúdo</a>
<?php if ($usuario): ?>
<header class="topo">
 <div class="limite barra">
   <a class="marca" href="<?= e(url()) ?>">Mentoria<span>Gestor</span></a>
   <nav aria-label="Principal">
   <?php $secoes = ['/'=>'Início'] + (gestor()?['/alunos'=>'Alunos']:[]) + ['/relatorios'=>'Planos de ação'];
   foreach ($secoes as $path=>$nome): ?>
     <a href="<?= e(url($path)) ?>"><?= e($nome) ?></a>
   <?php endforeach; ?>
   </nav>
   <div class="perfil"><span><?= e($usuario['nome']) ?></span>
     <form method="post" action="<?= e(url('/logout')) ?>"><?php token(); botao('Sair',null,'sair','Saindo…'); ?></form>
   </div>
 </div>
</header>
<?php endif; ?>
<main id="conteudo" class="limite <?= $usuario?'pagina':'acesso' ?>">
<?php if ($flash) aviso($flash[1],$flash[0]); ?>
