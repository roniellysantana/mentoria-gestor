<?php
// Roteador para o servidor local do PHP. Execute na raiz do projeto.
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(css|js)/[a-zA-Z0-9_.-]+$~D', $path)
    || preg_match('~^/uploads/[a-z_]+_[0-9a-f]+\.pdf$~D', $path)) {
    return false;
}
$_SERVER['SCRIPT_NAME'] = '/index.php';
require dirname(__DIR__) . '/public/index.php';
