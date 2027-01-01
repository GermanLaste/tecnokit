# Compatible con Windows PowerShell 5.1. Las consultas usan datos simulados.
$ErrorActionPreference = 'Stop'
$data = node -e "process.stdout.write(Buffer.from(JSON.stringify([...require('./src/scripts'),...require('./src/catalogo-en')(require('./src/catalogo')).lista.filter(r=>r.script)])).toString('base64'))"
$scripts = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($data)) | ConvertFrom-Json
foreach ($item in $scripts) {
    $parseErrors = $null
    $null = [System.Management.Automation.Language.Parser]::ParseInput($item.script, [ref]$null, [ref]$parseErrors)
    if ($parseErrors) { throw "$($item.id) $($parseErrors[0].Message)" }
}
Write-Output "Sintaxis correcta en PowerShell $($PSVersionTable.PSVersion) para $($scripts.Count) scripts."

# Los reemplazos solo existen dentro de esta prueba. No se ejecutan los dos scripts que escriben archivos.
function Test-TecnoKitReports {
    function Get-CimInstance {
        param($ClassName, $Filter)
        switch ($ClassName) {
            Win32_ComputerSystem { [pscustomobject]@{Manufacturer='Taller'; Model='Notebook 1'} }
            Win32_OperatingSystem { [pscustomobject]@{Caption='Windows'; BuildNumber='12345'} }
            Win32_Processor { [pscustomobject]@{Name='CPU demo'} }
            Win32_PhysicalMemory { [pscustomobject]@{DeviceLocator='DIMM1'; Capacity=8GB; PartNumber='RAM123'} }
            Win32_LogicalDisk { [pscustomobject]@{DeviceID='C:'; FreeSpace=60GB; Size=120GB} }
            Win32_PnPEntity {
                [pscustomobject]@{Name='Red'; Present=$true; ConfigManagerErrorCode=28; HardwareID=@('DISP001')}
                [pscustomobject]@{Name='Ignorar'; Present=$false; ConfigManagerErrorCode=22}
            }
            default { throw $ClassName }
        }
    }
    function Test-Path { $true }
    function Get-ItemProperty {
        [pscustomobject]@{DisplayName='Programa demo'; DisplayVersion='1'; Publisher='Taller'}
        [pscustomobject]@{DisplayName='Ignorar'; SystemComponent=1}
    }
    function Get-WinEvent {
        [pscustomobject]@{TimeCreated=Get-Date; Id=41; ProviderName='Microsoft-Windows-Kernel-Power'}
        [pscustomobject]@{TimeCreated=Get-Date; Id=41; ProviderName='Ignorar'}
    }
    $esperados = @{
        'ps-equipo' = 'Notebook 1','CPU demo','DIMM1','120'
        'ps-dispositivos' = 'DISP001','28'
        'ps-programas' = 'Programa demo'
        'ps-reinicios' = 'Kernel-Power'
    }
    foreach ($id in $esperados.Keys) {
        foreach ($item in ($scripts | Where-Object { $_.id -eq $id })) {
            $resultado = & ([scriptblock]::Create($item.script)) | Out-String -Width 180
            if ($resultado -match 'Ignorar') { throw "Error de filtrado en $id" }
            foreach ($valor in $esperados[$id]) {
                if (!$resultado.Contains($valor)) { throw "Falta $valor en $id" }
            }
            Write-Output "OK $id $($item.title)"
        }
    }
}
Test-TecnoKitReports
