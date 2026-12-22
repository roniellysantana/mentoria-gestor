<?php
class RelatorioController extends Controller
{
    public function index(): void
    {
        Auth::exigirLogin();
        if (!gestor()) {
            header('Location: '. url('/planos'));
            exit;
        }
        $this->view('relatorios/index',['title'=>'Planos de ação',
          'alunos'=>(new Aluno((new Database())->conectar()))->listarTodos()]);
    }
}
