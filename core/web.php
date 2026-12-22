<?php

function url(string $path = '/'): string
{
    return rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/') . '/' . ltrim($path, '/');
}

function e(mixed $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function gestor(): bool
{
    return in_array($_SESSION['usuario']['perfil'] ?? '', ['mentor', 'administrador'], true);
}

function voltar(string $destino, string $mensagem, string $tipo = 'sucesso'): never
{
    $_SESSION['aviso'] = [$tipo, $mensagem];
    header('Location: ' . url($destino), true, 303);
    exit;
}

function post(string $chave): string
{
    return is_string($_POST[$chave] ?? null) ? trim($_POST[$chave]) : '';
}

function dataValida(string $valor): bool
{
    $d = DateTimeImmutable::createFromFormat('!Y-m-d', $valor);
    return $d && $d->format('Y-m-d') === $valor;
}

function br(string $data): string
{
    return date('d/m/Y', strtotime($data));
}
