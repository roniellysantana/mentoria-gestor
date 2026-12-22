<div class="login">
  <section class="apresentacao" aria-label="MentoriaGestor">
    <div class="marca">Mentoria<span>Gestor</span></div>
    <p class="chamada">Acompanhe cada quinzena de estudos.</p>
    <p>Organize as metas dos alunos e acompanhe as ações de cada plano.</p>
    <div class="amostra"><span class="rotulo">Plano quinzenal · Exemplo</span><strong>2 de 3 ações concluídas</strong>
      <progress max="3" value="2" aria-label="Progresso de exemplo"></progress></div>
  </section>
  <form method="post" action="<?= e(url('/login')) ?>" class="pilha">
    <h1>Acesse sua conta</h1>
    <?php token(); resumo($erros);
    campo('email','E-mail','email',$email,$erros,['required'=>true,'autocomplete'=>'username','maxlength'=>150]);
    campo('senha','Senha','password','',$erros,['required'=>true,'autocomplete'=>'current-password']);
    botao('Entrar',null,'','Entrando…'); ?>
  </form>
</div>
