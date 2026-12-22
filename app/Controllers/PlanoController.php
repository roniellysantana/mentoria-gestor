<?php
class PlanoController extends Controller
{
    private Plano $planos;
    private array $aluno;
    private int $id;

    public function __construct()
    {
        Auth::exigirLogin();
        $db=(new Database())->conectar();
        $this->planos=new Plano($db);
        $this->id=gestor() ? (int)($_GET['aluno']??0) : $this->planos->vinculo((int)Auth::usuario()['id']);
        $a=(new Aluno($db))->buscarPorId($this->id);
        if (!$a) voltar('/',gestor()?'Selecione um aluno cadastrado.':'Não há matrícula ativa vinculada à sua conta. Consulte o mentor.','erro');
        $this->aluno=$a;
    }

    public function index(): void
    {
        $this->view('planos/index',['title'=>'Planos de ação','aluno'=>$this->aluno,
            'planos'=>$this->planos->historico($this->id)]);
    }

    public function criar(): void
    {
        Auth::exigirPerfil(['mentor','administrador']);
        $h=$this->planos->historico($this->id);
        $data = $h[0]['fim'] ?? date('Y-m-d');
        $base = new DateTimeImmutable($data);
        $d=['relatorio'=>$data,'inicio'=>$base->modify('+1 day')->format('Y-m-d'),
            'fim'=>$base->modify('+15 days')->format('Y-m-d'),'sintese'=>'','acoes'=>[]];
        $copiar=(int)($_GET['copiar']??0);
        foreach ($h as $plano) {
            foreach ($plano['acoes'] as $a) {
                if ($copiar===(int)$a['tarefa'] && !$a['concluida_em']) {
                    $d['acoes'][]=['descricao'=>$a['descricao'],'prazo'=>''];
                }
            }
        }
        if (!$d['acoes']) $d['acoes'][]=['descricao'=>'','prazo'=>''];
        $this->formulario($d);
    }

    private function formulario(array $dados,array $erros=[]): void
    {
        $this->view('planos/criar',['title'=>'Criar plano de ação','aluno'=>$this->aluno,'dados'=>$dados,'erros'=>$erros]);
    }

    public function salvar(): void
    {
        Auth::exigirPerfil(['mentor','administrador']);
        $d=['acoes'=>[],'sintese'=>post('sintese')];
        $erros=[];
        foreach (['relatorio','inicio','fim'] as $k) {
            $d[$k]=post($k);
            if (!dataValida($d[$k])) $erros[$k]='Escolha uma data válida.';
        }
        if (!$erros) {
            if ($d['inicio']<$d['relatorio']) $erros['inicio']='Escolha uma data igual ou posterior à do relatório.';
            if ($d['fim']<$d['inicio']) $erros['fim']='O fim não pode ser anterior ao início.';
        }
        if (mb_strlen($d['sintese'])>1000) $erros['sintese']='Use até 1.000 caracteres.';
        $linhas=$_POST['acoes']??[];
        if (!$linhas || !is_array($linhas)) $linhas=[[]];
        foreach (array_values($linhas) as $i=>$row) {
            $acao=is_string($row['descricao']??null)?trim($row['descricao']):'';
            $prazo=is_string($row['prazo']??null)?$row['prazo']:'';
            if ($acao==='' || mb_strlen($acao)>300) $erros['acao-'.$i]='Descreva a ação em até 300 caracteres.';
            if (!dataValida($prazo)||$prazo<$d['inicio']||$prazo>$d['fim']) $erros['prazo-'.$i]='Use uma data dentro do período do plano.';
            $d['acoes'][]=['descricao'=>$acao,'prazo'=>$prazo];
        }
        if (!$erros) {
            try {
                $this->planos->criar($this->id,(int)Auth::usuario()['id'],$d);
                voltar('/planos?aluno='.$this->id,'Plano de '.$this->aluno['nome'].' registrado.');
            } catch (PDOException $e) {
                $erros['relatorio']=$e->getCode()==='23000'?'Já há um plano para este relatório. Confira a data.':'Não foi possível salvar. Tente novamente.';
            }
        }
        $this->formulario($d,$erros);
    }

    public function tarefa(): void
    {
        Auth::exigirPerfil(['aluno']);
        $obs=post('observacao');
        if (mb_strlen($obs)>500) voltar('/planos','Use até 500 caracteres no comentário.','erro');
        $ok=$this->planos->atualizarTarefa($this->id,(int)post('tarefa'),post('concluida')==='1',$obs);
        if (!$ok) voltar('/planos','Ação indisponível para esta conta.','erro');
        voltar('/planos#tarefa-'.(int)post('tarefa'),'Progresso atualizado.');
    }
}
