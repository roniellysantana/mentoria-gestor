<?php
class AlunoController extends Controller
{
    private Aluno $alunos;

    public function __construct()
    {
        Auth::exigirPerfil(['administrador','mentor']);
        $this->alunos = new Aluno((new Database())->conectar());
    }

    public function index(): void
    {
        $this->view('alunos/index',['title'=>'Alunos','alunos'=>$this->alunos->listarTodos()]);
    }

    private function localizar(int $id): array
    {
        $aluno = $this->alunos->buscarPorId($id);
        if (!$aluno) voltar('/alunos','Aluno não encontrado. Atualize a lista.', 'erro');
        return $aluno;
    }

    private function formulario(array $dados, array $erros=[]): void
    {
        $editar = isset($dados['id']);
        $this->view($editar?'alunos/editar':'alunos/criar',[
            'title'=>$editar?'Editar aluno':'Cadastrar aluno',
            'dados'=>$dados, 'editar'=>$editar, 'erros'=>$erros
        ]);
    }

    public function criar(): void { $this->formulario([]); }
    public function editar(): void { $this->formulario($this->localizar((int)($_GET['id'] ?? 0))); }
    public function salvar(): void { $this->gravar(false); }
    public function atualizar(): void { $this->gravar(true); }

    private function gravar(bool $editar): void
    {
        $d = $editar ? $this->localizar((int)post('id')) : [];
        foreach (['nome','email','telefone','concurso_alvo','meta_semanal_sessoes','data_inicio','plano'] as $k) {
            $d[$k]=post($k);
        }
        $d['status']=$editar?post('status'):'ativo';
        $erros=[];
        foreach (['nome'=>'Nome','concurso_alvo'=>'Concurso-alvo','email'=>'E-mail','telefone'=>'Telefone'] as $k=>$r) {
            $limite = $k==='telefone'?20:150;
            if ($d[$k]==='' && $k!=='telefone') $erros[$k]="Preencha o campo $r.";
            if (mb_strlen($d[$k])>$limite) $erros[$k]="Use no máximo $limite caracteres.";
        }
        if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) {
            $erros['email']='Informe um e-mail válido.';
        } elseif ($this->alunos->emailExiste($d['email'],$d['id']??null)) {
            $erros['email']='Já existe um aluno com este e-mail. Confira o cadastro.';
        }
        if (!filter_var($d['meta_semanal_sessoes'],FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>4294967295]])) {
            $erros['meta_semanal_sessoes']='Informe pelo menos 1 sessão, em número inteiro.';
        }
        if (!dataValida($d['data_inicio'])) $erros['data_inicio']='Escolha uma data válida.';
        if (!in_array($d['plano'],['trimestral','semestral','anual'],true)) $erros['plano']='Selecione o plano.';
        if (!in_array($d['status'],['ativo','inativo'],true)) $erros['status']='Selecione a situação.';
        $arquivos=[];
        if ($editar) {
            foreach (['edital','plano_acao'] as $k) {
                $f = $_FILES[$k] ?? null;
                if (!$f || $f['error']===UPLOAD_ERR_NO_FILE) continue;
                if ($f['error']!==UPLOAD_ERR_OK || $f['size']>5*1024*1024) {
                    $erros[$k]='Selecione um PDF de até 5 MB.';
                } elseif (strtolower(pathinfo($f['name'],PATHINFO_EXTENSION))!=='pdf' || mime_content_type($f['tmp_name'])!=='application/pdf') {
                    $erros[$k]='Escolha um arquivo no formato PDF.';
                } else $arquivos[$k]=$f['tmp_name'];
            }
        }
        if ($erros) {
            $this->formulario($d,$erros);
            return;
        }
        $originais=$d;
        $criados=[];
        try {
            foreach ($arquivos as $k=>$tmp) {
                $nome=$k . '_' . bin2hex(random_bytes(8)) . '.pdf';
                $arquivo=__DIR__.'/../../public/uploads/'.$nome;
                if (!move_uploaded_file($tmp,$arquivo)) throw new RuntimeException('Falha de escrita.');
                $criados[]=$arquivo;
                $d[$k.'_arquivo']=$nome;
            }
            if ($editar) $this->alunos->atualizar($d);
            else $this->alunos->cadastrar($d);
        } catch (RuntimeException $ex) {
            foreach ($criados as $arquivo) unlink($arquivo);
            $this->formulario($originais,['_'=>'Não foi possível salvar. Confira os dados e selecione novamente os anexos.']);
            return;
        }
        voltar('/alunos',$editar?'Dados de '.$d['nome'].' atualizados. Meta semanal de '.$d['meta_semanal_sessoes'].' sessões.':'Aluno cadastrado com sucesso.');
    }

    public function excluir(): void
    {
        $a=$this->localizar((int)post('id'));
        if (post('confirmar')!=='sim') {
            $this->view('alunos/confirmar',['title'=>'Confirmar exclusão','aluno'=>$a]);
            return;
        }
        try {
            $this->alunos->excluir($a['id']);
        } catch (PDOException $ex) {
            voltar('/alunos','Não foi possível excluir o aluno. Tente novamente.','erro');
        }
        voltar('/alunos','Cadastro de '.$a['nome'].' excluído.');
    }
}
