<?php
class AuthController extends Controller
{
    public function login(): void
    {
        if (Auth::autenticado()) {
            header('Location: ' . url());
            exit;
        }
        $this->view('auth/login', ['title'=>'Entrar', 'email'=>'', 'erros'=>[]]);
    }

    public function autenticar(): void
    {
        $email = post('email');
        $senha = is_string($_POST['senha'] ?? null) ? $_POST['senha'] : '';
        $erros = [];
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $erros['email'] = 'Informe um e-mail válido.';
        if ($senha === '') $erros['senha'] = 'Informe sua senha.';
        if (!$erros) {
            $alvo = new Usuario((new Database())->conectar());
            $u = $alvo->buscarPorEmail($email);
            if ($u && $u['status'] === 'ativo' && password_verify($senha, $u['senha'])) {
                session_regenerate_id(true);
                $_SESSION['usuario'] = array_intersect_key($u,array_flip(['id','nome','email','perfil']));
                voltar('/', 'Acesso realizado com sucesso.');
            }
            $erros['senha'] = 'Confira seu e-mail e sua senha e tente novamente.';
        }
        $this->view('auth/login', ['title'=>'Entrar','email'=>$email,'erros'=>$erros]);
    }

    public function logout(): void
    {
        $_SESSION = [];
        session_regenerate_id(true);
        voltar('/login','Você saiu da conta.');
    }
}
