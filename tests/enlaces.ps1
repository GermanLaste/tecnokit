# Comprobación opcional solo del catálogo público. No se ejecutan ni guardan descargas.
param([string[]]$Ids)
$items = node -e "console.log(JSON.stringify(require('./src/catalogo.js').lista))" | ConvertFrom-Json
$links = foreach ($item in $items) {
    if ($Ids -and $item.id -notin $Ids) { continue }
    foreach ($type in 'url', 'direct') {
        if ($item.$type) {
            [pscustomobject]@{ Id=$item.id; Tipo=$type; Enlace=$item.$type }
        }
    }
    if ($item.variants) {
        $n=1
        foreach ($v in ($item.variants | Select-Object -Skip 1)) {
            $n++
            if ($v.url -ne $item.url) { [pscustomobject]@{ Id=($item.id+'-'+$n); Tipo='url'; Enlace=$v.url } }
            [pscustomobject]@{ Id=($item.id+'-'+$n); Tipo='direct'; Enlace=$v.direct }
        }
    }
}
$links | ForEach-Object -Parallel {
    $argsCurl = @('--silent','--location','--max-time','20','--proto','=https','--max-redirs','7',
        '--output','NUL','--write-out','%{http_code}|%{content_type}|%{url_effective}|%{errormsg}')
    $info = curl.exe @argsCurl --head $_.Enlace
    if ($info -notmatch '^(2|403|429)' -and $_.Tipo -eq 'url') {
        $info = curl.exe @argsCurl --max-filesize 3000000 $_.Enlace
    }
    $code,$mime,$target,$errorText = $info -split '\|'
    [pscustomobject]@{ Id=$_.Id; Tipo=$_.Tipo; Codigo=$code; Contenido=$mime; Destino=($target -split '\?')[0]; ErrorCurl=$errorText }
} -ThrottleLimit 6
