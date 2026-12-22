<?php
class HomeController extends Controller
{
    public function index(): void
    {
        Auth::exigirLogin();
        $data=['title'=>'Início'];
        if (gestor()) {
            $db=(new Database())->conectar();
            $ativos=array_filter((new Aluno($db))->listarTodos(),fn($a)=>$a['status']==='ativo');
            $data += ['ativos'=>count($ativos),'metas'=>array_sum(array_column($ativos,'meta_semanal_sessoes')),
                      'total'=>(new Plano($db))->contar()];
        }
        $this->view('home/index',$data);
    }
}
