<?php

session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);
require_once __DIR__ . '/../core/web.php';
require_once __DIR__ . '/../app/Views/componentes.php';
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));
if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals($_SESSION['csrf'], post('csrf'))) {
    voltar('/','Sessão expirada. Confira os dados e tente novamente.', 'erro');
}
set_exception_handler(static function (Throwable $erro): void {
    error_log('MentoriaGestor ' . get_class($erro) . ' em ' . basename($erro->getFile()) . ' linha ' . $erro->getLine());
    http_response_code(500);
    echo '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Operação não concluída</title><main><h1>Operação não concluída</h1><p>Verifique a conexão com o banco e tente novamente.</p><a href="' . e(url()) . '">Voltar ao início</a></main></html>';
});

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../core/Router.php';
require_once __DIR__ . '/../core/Auth.php';

require_once __DIR__ . '/../config/database.php';

require_once __DIR__ . '/../app/Models/Aluno.php';
require_once __DIR__ . '/../app/Models/Usuario.php';

require_once __DIR__ . '/../app/Controllers/HomeController.php';
require_once __DIR__ . '/../app/Controllers/AuthController.php';
require_once __DIR__ . '/../app/Controllers/AlunoController.php';
require_once __DIR__ . '/../app/Controllers/ConcursoController.php';
require_once __DIR__ . '/../app/Controllers/DisciplinaController.php';
require_once __DIR__ . '/../app/Controllers/RelatorioController.php';

require_once __DIR__ . '/../app/Models/Plano.php';
require_once __DIR__ . '/../app/Controllers/PlanoController.php';

$router = new Router();
$router->get('/planos', [PlanoController::class, 'index']);
$router->get('/planos/criar', [PlanoController::class, 'criar']);
$router->post('/planos/salvar', [PlanoController::class, 'salvar']);
$router->post('/planos/tarefa', [PlanoController::class, 'tarefa']);

$router->get('/login', [AuthController::class, 'login']);
$router->post('/login', [AuthController::class, 'autenticar']);
$router->post('/logout', [AuthController::class, 'logout']);

$router->get('/', [HomeController::class, 'index']);

$router->get('/alunos', [AlunoController::class, 'index']);
$router->get('/alunos/criar', [AlunoController::class, 'criar']);
$router->post('/alunos/salvar', [AlunoController::class, 'salvar']);
$router->get('/alunos/editar', [AlunoController::class, 'editar']);
$router->post('/alunos/atualizar', [AlunoController::class, 'atualizar']);
$router->post('/alunos/excluir', [AlunoController::class, 'excluir']);

$router->get('/concursos', [ConcursoController::class, 'index']);
$router->get('/disciplinas', [DisciplinaController::class, 'index']);
$router->get('/relatorios', [RelatorioController::class, 'index']);

$router->dispatch(
    $_SERVER['REQUEST_METHOD'],
    $_SERVER['REQUEST_URI']
);
