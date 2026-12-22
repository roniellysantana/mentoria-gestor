<?php

class Plano
{
    public function __construct(private PDO $db) {}

    public function vinculo(int $usuario): int
    {
        $s=$this->db->prepare("SELECT v.aluno_id FROM vinculos_aluno v
          JOIN alunos a ON a.id=v.aluno_id JOIN usuarios u ON u.id=v.usuario_id
          WHERE v.usuario_id=? AND u.perfil='aluno' AND u.status='ativo' AND a.status='ativo'");
        $s->execute([$usuario]);
        return (int)$s->fetchColumn();
    }

    public function contar(): int
    {
        return (int)$this->db->query('SELECT COUNT(*) FROM planos_quinzenais')->fetchColumn();
    }

    public function historico(int $aluno): array
    {
        $s=$this->db->prepare('SELECT p.id,p.relatorio,p.sintese,p.inicio,p.fim,
          t.id AS tarefa,t.descricao,t.prazo,t.concluida_em,t.observacao
          FROM planos_quinzenais p JOIN acoes_plano t ON t.plano_id=p.id
          WHERE p.aluno_id=? ORDER BY p.inicio DESC,p.id DESC,t.prazo,t.id');
        $s->execute([$aluno]);
        $h=[];
        foreach ($s as $r) {
            $id=$r['id'];
            $h[$id] ??= array_intersect_key($r,array_flip(['id','relatorio','sintese','inicio','fim']))
                        + ['acoes'=>[],'feitas'=>0];
            $h[$id]['acoes'][]=$r;
            if ($r['concluida_em']) $h[$id]['feitas']++;
        }
        return array_values($h);
    }

    public function criar(int $aluno,int $mentor,array $d): void
    {
        $this->db->beginTransaction();
        try {
            $s=$this->db->prepare('INSERT INTO planos_quinzenais
                (aluno_id,mentor_id,relatorio,sintese,inicio,fim) VALUES (?,?,?,?,?,?)');
            $s->execute([$aluno,$mentor,$d['relatorio'],$d['sintese'],$d['inicio'],$d['fim']]);
            $id=$this->db->lastInsertId();
            $t=$this->db->prepare('INSERT INTO acoes_plano (plano_id,descricao,prazo) VALUES (?,?,?)');
            foreach ($d['acoes'] as $a) $t->execute([$id,$a['descricao'],$a['prazo']]);
            $this->db->commit();
        } catch (Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function atualizarTarefa(int $aluno,int $id,bool $feita,string $obs): bool
    {
        $s=$this->db->prepare('SELECT t.id FROM acoes_plano t
             JOIN planos_quinzenais p ON t.plano_id=p.id WHERE t.id=? AND p.aluno_id=?');
        $s->execute([$id,$aluno]);
        if (!$s->fetchColumn()) return false;
        $q=$this->db->prepare('UPDATE acoes_plano SET observacao=?,
            concluida_em=CASE WHEN ?=1 THEN COALESCE(concluida_em,CURRENT_DATE) ELSE NULL END
            WHERE id=? AND plano_id IN (SELECT id FROM planos_quinzenais WHERE aluno_id=?)');
        return $q->execute([$obs,(int)$feita,$id,$aluno]);
    }
}
