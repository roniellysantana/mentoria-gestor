<?php
// Somente via terminal. Nunca cria registros se o banco já possui usuários ou alunos.
if (PHP_SAPI !== 'cli') exit;
require __DIR__.'/../config/database.php';
require __DIR__.'/../app/Models/Usuario.php';
require __DIR__.'/../app/Models/Plano.php';
$db=(new Database())->conectar();
foreach (['usuarios','alunos'] as $t) {
    if ((int)$db->query("SELECT COUNT(*) FROM $t")->fetchColumn()) {
        fwrite(STDERR,"A demonstração requer um banco vazio. Nenhum registro foi alterado.\n");
        exit(1);
    }
}
$senha=getenv('DEMO_PASSWORD') ?: bin2hex(random_bytes(10));
$usuario=new Usuario($db);
$db->beginTransaction();
foreach ([['Lia Rocha','lia@example.org','mentor'],['Ana Lima','ana@example.org','aluno'],['Bruno Reis','bruno@example.org','aluno']] as [$nome,$email,$perfil]) {
    $usuario->cadastrar(['nome'=>$nome,'email'=>$email,'senha'=>password_hash($senha,PASSWORD_DEFAULT),'perfil'=>$perfil,'status'=>'ativo']);
    $ids[$email]=(int)$db->lastInsertId();
}
$cad=$db->prepare("INSERT INTO alunos (nome,email,concurso_alvo,meta_semanal_sessoes,data_inicio,plano,status)
 VALUES (?,?,?,?,'2026-12-01',?,?)");
foreach ([['Ana Lima','ana@example.org','Bombeiro PE',12,'semestral','ativo'],
 ['Bruno Reis','bruno@example.org','PC BA',18,'anual','ativo'],
 ['Carla Luz','carla@example.org','Perícia AL',15,'trimestral','inativo']] as $aluno) {
    $cad->execute($aluno);
    $a[$aluno[1]]=(int)$db->lastInsertId();
    if (isset($ids[$aluno[1]])) {
        $db->prepare('INSERT INTO vinculos_aluno (usuario_id,aluno_id) VALUES (?,?)')
            ->execute([$ids[$aluno[1]],$a[$aluno[1]]]);
    }
}
$db->commit();
$model=new Plano($db);
$id=$a['ana@example.org'];
foreach ([['2026-11-30','2026-12-01','2026-12-15'],['2026-12-15','2026-12-16','2026-12-30']] as $i=>[$rel,$ini,$fim]) {
    $tarefas=$i?['Direito Penal · Refazer 10 questões do caderno de erros','Português · Revisar concordância verbal','Direito Constitucional · Revisar direitos fundamentais']:
        ['Montar o ciclo de estudos','Organizar o caderno de erros','Revisar o simulado'];
    $prazos=$i?['2026-12-18','2026-12-22',$fim]:['2026-12-03','2026-12-09',$fim];
    $acoes=[];
    foreach ($tarefas as $j=>$texto) $acoes[]=['descricao'=>$texto,'prazo'=>$prazos[$j]];
    $model->criar($id,$ids['lia@example.org'],['relatorio'=>$rel,'inicio'=>$ini,'fim'=>$fim,'sintese'=>'Exemplo de acompanhamento quinzenal.','acoes'=>$acoes]);
    $plano=$model->historico($id)[0];
    foreach ($plano['acoes'] as $j=>$acao) {
        if ($i && $j===2) continue;
        $db->prepare("UPDATE acoes_plano SET concluida_em=? WHERE id=?")
           ->execute([$i && $j===1?'2026-12-21':$acao['prazo'],$acao['tarefa']]);
    }
}
echo "Dados fictícios inseridos. Contas de demonstração: lia@example.org, ana@example.org e bruno@example.org.\n";
if (!getenv('DEMO_PASSWORD')) echo "Senha local de demonstração: $senha\n";
