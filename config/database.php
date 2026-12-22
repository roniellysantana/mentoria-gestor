<?php
class Database
{
    public function conectar(): PDO
    {
        $host = getenv('DB_HOST') ?: 'localhost';
        $nome = getenv('DB_NAME') ?: 'mentoria_gestor';
        return new PDO(
            "mysql:host=$host;dbname=$nome;charset=utf8mb4",
            getenv('DB_USER') ?: 'root',
            getenv('DB_PASS') === false ? '' : getenv('DB_PASS'),
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
             PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
             PDO::ATTR_EMULATE_PREPARES => false]
        );
    }
}
