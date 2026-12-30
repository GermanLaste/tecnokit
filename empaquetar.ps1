# Genera el HTML portátil y un ZIP con solo los archivos públicos.
$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    node portatil.js
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo generar el archivo portátil.' }
    $publicos = Get-Content -LiteralPath publicos.json -Raw -Encoding utf8 | ConvertFrom-Json
    $destino = Join-Path $PSScriptRoot 'dist/TecnoKit-web.zip'
    $stream = [IO.File]::Open($destino, [IO.FileMode]::Create)
    $zip = [IO.Compression.ZipArchive]::new($stream, [IO.Compression.ZipArchiveMode]::Create)
    try {
        foreach ($archivo in $publicos) {
            $ruta = Join-Path $PSScriptRoot $archivo
            [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $ruta, $archivo) | Out-Null
        }
    } finally {
        $zip.Dispose()
        $stream.Dispose()
    }
    $lectura = [IO.Compression.ZipFile]::OpenRead($destino)
    try {
        foreach ($archivo in $publicos) {
            $entrada = $lectura.GetEntry($archivo)
            $original = (Get-FileHash -LiteralPath $archivo).Hash
            $contenido = $entrada.Open()
            try {
                if ((Get-FileHash -InputStream $contenido).Hash -ne $original) { throw "Archivo diferente en el ZIP: $archivo" }
            } finally { $contenido.Dispose() }
        }
    } finally { $lectura.Dispose() }
    Write-Output "Listo dist/TecnoKit-web.zip con $($publicos.Count) archivos comprobados."
} finally { Pop-Location }
