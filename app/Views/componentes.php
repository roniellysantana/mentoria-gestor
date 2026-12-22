<?php
function token(): void
{
    echo '<input type="hidden" name="csrf" value="' . e($_SESSION['csrf']) . '">';
}

function botao(string $texto, ?string $destino=null, string $estilo='', string $espera='Salvando…'): void
{
    $classe = e('botao ' . $estilo);
    if ($destino !== null) {
        echo '<a class="' . $classe . '" href="' . e(url($destino)) . '">' . e($texto) . '</a>';
    } else {
        echo '<button class="' . $classe . '" type="submit" data-espera="' . e($espera) . '">' . e($texto) . '</button>';
    }
}

function aviso(string $texto,string $tipo='sucesso'): void
{
    $erro = $tipo === 'erro';
    echo '<div class="aviso ' . ($erro?'erro':'sucesso') . '" role="' . ($erro?'alert':'status') . '">'
        . e($texto) . '</div>';
}

function resumo(array $erros): void
{
    if ($erros) aviso($erros['_'] ?? 'Confira os campos indicados antes de continuar.', 'erro');
}

function cartao(string $titulo, string $valor, string $texto, string $destino): void
{
    echo '<a class="cartao atalho" href="' . e(url($destino)) . '"><span>' . e($titulo)
       . '</span><strong>' . e($valor) . '</strong><span>' . e($texto) . '</span></a>';
}

function campo(string $id, string $titulo, string $tipo, mixed $valor, array $erros, array $attrs=[], array $opcoes=[]): void
{
    $erro = $erros[$id] ?? '';
    $name = $attrs['name'] ?? $id;
    unset($attrs['name']);
    $extra = '';
    foreach ($attrs as $k=>$v) {
        if ($v !== false) $extra .= ' ' . e($k) . ($v===true ? '' : '="' . e($v) . '"');
    }
    $comum = 'id="' . e($id) . '" name="' . e($name) . '" data-campo aria-describedby="erro-' . e($id)
           . '" aria-invalid="' . ($erro ? 'true' : 'false') . '"' . $extra;
    echo '<div class="campo"><label for="' . e($id) . '">' . e($titulo) . '</label>';
    if ($tipo==='select') {
        echo '<select ' . $comum . '>';
        foreach ($opcoes as $chave=>$rotulo) {
            echo '<option value="' . e($chave) . '"' . ((string)$chave===(string)$valor?' selected':'') . '>' . e($rotulo) . '</option>';
        }
        echo '</select>';
    } elseif ($tipo==='textarea') {
        echo '<textarea rows="3" ' . $comum . '>' . e($valor) . '</textarea>';
    } else {
        echo '<input type="' . e($tipo) . '" ' . $comum . (in_array($tipo,['file','password'],true)?'':' value="' . e($valor) . '"') . '>';
    }
    echo '<span class="mensagem-campo" id="erro-' . e($id) . '" aria-live="polite">' . e($erro) . '</span></div>';
}
