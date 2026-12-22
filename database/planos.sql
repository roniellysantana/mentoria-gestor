-- Executar no banco da aplicação após o esquema de Web II.
CREATE TABLE IF NOT EXISTS vinculos_aluno (
    usuario_id INT UNSIGNED PRIMARY KEY,
    aluno_id INT UNSIGNED NOT NULL UNIQUE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS planos_quinzenais (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    aluno_id INT UNSIGNED NOT NULL,
    mentor_id INT UNSIGNED NOT NULL,
    relatorio DATE NOT NULL,
    sintese VARCHAR(1000) NOT NULL DEFAULT '',
    inicio DATE NOT NULL,
    fim DATE NOT NULL,
    UNIQUE KEY plano_relatorio (aluno_id, relatorio),
    FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
    FOREIGN KEY (mentor_id) REFERENCES usuarios(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS acoes_plano (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    plano_id INT UNSIGNED NOT NULL,
    descricao VARCHAR(300) NOT NULL,
    prazo DATE NOT NULL,
    concluida_em DATE NULL,
    observacao VARCHAR(500) NOT NULL DEFAULT '',
    FOREIGN KEY (plano_id) REFERENCES planos_quinzenais(id) ON DELETE CASCADE
) ENGINE=InnoDB;
