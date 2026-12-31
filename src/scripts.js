// Código local de TecnoKit. El navegador solo lo muestra, copia o guarda.
const scriptsWindows = (() => {
  function ficha(id, cat, title, desc, tags, doc, permisos, efecto, lectura, cuerpo) {
    const script = "# TecnoKit · "+title+"\n# "+permisos+" · "+efecto+"\n& {\n"+cuerpo.trimEnd()+"\n}\n";
    return {id:"ps-"+id,cat,title,desc,os:"Windows",tags:"script scripts powershell ps1 "+tags,
      url:"https://learn.microsoft.com/"+doc,permisos,efecto,lectura,script};
  }
  const usuario="Usuario estándar", admin="Administrador", consulta="Solo lectura";
  return [
    ficha("equipo","diagnostico","Ficha técnica de la PC",
      "Consultá modelo, procesador, RAM por módulo y espacio libre antes de cotizar una mejora.",
      "inventario hardware computadora memoria ram ranuras almacenamiento disco espacio libre",
      "es-es/powershell/scripting/samples/collecting-information-about-computers",usuario,consulta,
      "La tabla muestra los módulos que informa el firmware. Consultá el manual del modelo para saber si hay ranuras libres o memoria soldada.",
`  $pc = Get-CimInstance -ClassName Win32_ComputerSystem -ErrorAction Stop
  $so = Get-CimInstance -ClassName Win32_OperatingSystem -ErrorAction Stop
  $cpu = Get-CimInstance -ClassName Win32_Processor -ErrorAction Stop
  [pscustomobject]@{
    Modelo = "$($pc.Manufacturer) $($pc.Model)"
    CPU = $cpu.Name -join ', '
    Windows = "$($so.Caption) ($($so.BuildNumber))"
  } | Format-List
  Get-CimInstance -ClassName Win32_PhysicalMemory -ErrorAction Stop |
    Select-Object DeviceLocator, @{n='RAM_GiB';e={[math]::Round($_.Capacity / 1GB, 1)}}, PartNumber |
    Format-Table -AutoSize
  Get-CimInstance -ClassName Win32_LogicalDisk -Filter 'DriveType=3' -ErrorAction Stop |
    Select-Object DeviceID, @{n='Libre_GiB';e={[math]::Round($_.FreeSpace / 1GB, 1)}},
      @{n='Total_GiB';e={[math]::Round($_.Size / 1GB, 1)}} | Format-Table -AutoSize`),

    ficha("programas","software","Lista de programas instalados",
      "Anotá aplicaciones y versiones para preparar una reinstalación sin olvidarte de ningún programa.",
      "inventario software antes de formatear aplicaciones instaladas listado",
      "es-es/powershell/scripting/samples/working-with-software-installations",usuario,consulta,
      "Usá PowerShell de 64 bits. Lee las entradas de desinstalación del equipo y del usuario actual. Pueden faltar apps de la Store y programas portátiles. No copia licencias ni instaladores.",
String.raw`  $rutas = @(
    'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall'
    'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall'
    'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall'
  )
  $apps = foreach ($ruta in $rutas) {
    if (Test-Path -LiteralPath $ruta) {
      Get-ItemProperty -Path "$ruta\*" |
        Where-Object { $_.DisplayName -and $_.SystemComponent -ne 1 }
    }
  }
  $apps | Select-Object DisplayName, DisplayVersion, Publisher |
    Sort-Object DisplayName, DisplayVersion, Publisher -Unique |
    Format-Table -AutoSize -Wrap`),

    ficha("dispositivos","drivers","Dispositivos con errores",
      "Encontrá qué periféricos quedaron sin controlador o deshabilitados después de instalar Windows.",
      "drivers faltantes dispositivos desconocidos codigo 28 codigo 22 administrador de dispositivos",
      "en-us/windows/win32/cimwin32prov/win32-pnpentity",usuario,consulta,
      "El código 28 indica que falta el controlador y el 22 que el dispositivo está deshabilitado. Revisá cada caso en el Administrador de dispositivos antes de modificarlo.",
`  $fallas = @(Get-CimInstance -ClassName Win32_PnPEntity -ErrorAction Stop |
    Where-Object { $_.Present -ne $false -and $_.ConfigManagerErrorCode -gt 0 })
  if ($fallas.Count -eq 0) {
    'Sin dispositivos con error informado.'
  } else {
    $fallas | Select-Object Name, PNPClass, @{n='Codigo';e={$_.ConfigManagerErrorCode}},
      @{n='Hardware';e={$_.HardwareID | Select-Object -First 1}} |
      Format-List
  }`),

    ficha("reinicios","diagnostico","Historial de reinicios",
      "Revisá los últimos 14 días para distinguir reinicios solicitados de apagados inesperados.",
      "visor eventos se reinicia sola apagones kernel power error 41 6008 1074 windows",
      "en-us/troubleshoot/windows-server/performance/troubleshoot-unexpected-reboots-system-event-logs",usuario,consulta,
      "Los eventos 41 y 6008 pueden corresponder al mismo corte. El 1074 registra una solicitud de apagado o reinicio. La hora del evento puede ser la del arranque siguiente. Estos registros por sí solos no demuestran una falla de la fuente.",
`  $filtro = @{LogName='System'; Id=41,6008,1074; StartTime=(Get-Date).AddDays(-14)}
  $origen = @{41='Microsoft-Windows-Kernel-Power'; 6008='EventLog'; 1074='User32'}
  try {
    $eventos = @(Get-WinEvent -FilterHashtable $filtro -ErrorAction Stop |
      Where-Object { $_.ProviderName -eq $origen[[int]$_.Id] })
  } catch {
    if ($_.FullyQualifiedErrorId -notlike 'NoMatchingEventsFound*') { throw }
    $eventos = @()
  }
  if ($eventos.Count -eq 0) { 'Sin eventos coincidentes en los últimos 14 días.' }
  $eventos | Select-Object -First 40 TimeCreated, Id, ProviderName |
    Format-Table -AutoSize`),

    ficha("bateria","hardware","Informe de batería",
      "Generá el informe de Windows para comparar la capacidad original con la carga completa actual.",
      "battery report batteryreport notebook desgaste ciclos powercfg laptop",
      "es-es/windows-hardware/design/device-experiences/powercfg-command-line-options#batteryreport",usuario,"Crea un HTML temporal",
      "Abrí la ruta que devuelve el script. En Installed batteries, compará Design capacity y Full charge capacity con la calculadora de TecnoKit. El informe puede incluir el nombre del equipo y números de serie. Eliminá el archivo al terminar.",
String.raw`  $ruta = Join-Path $env:TEMP ("Bateria-" + [guid]::NewGuid() + ".html")
  & "$env:SystemRoot\System32\powercfg.exe" /batteryreport /output $ruta
  if ($LASTEXITCODE -ne 0 -or !(Test-Path -LiteralPath $ruta)) {
    throw 'Windows no pudo generar el informe de batería.'
  }
  $ruta`),

    ficha("drivers","drivers","Respaldo de drivers",
      "Exportá los controladores de terceros a una carpeta nueva antes de formatear.",
      "guardar drivers copia seguridad respaldar controladores antes formatear dism backup",
      "es-es/powershell/module/dism/export-windowsdriver",admin,"Escribe en el destino elegido",
      "Usá Windows PowerShell de 64 bits como administrador. Ingresá la ruta de una carpeta existente en otra unidad con espacio libre. Verificá que contenga los archivos INF necesarios antes de borrar el disco original. No incluye las aplicaciones del fabricante.",
`  $cuenta = [Security.Principal.WindowsIdentity]::GetCurrent()
  $actual = [Security.Principal.WindowsPrincipal]::new($cuenta)
  if (!$actual.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw 'Se necesita Windows PowerShell como administrador.'
  }
  $ruta = (Read-Host 'Carpeta de destino en otra unidad').Trim().Trim('"')
  if (!$ruta) { 'Cancelado.'; return }
  $base = Get-Item -LiteralPath $ruta -ErrorAction Stop
  if (!$base.PSIsContainer -or $base.PSProvider.Name -ne 'FileSystem') {
    throw 'Elegí una carpeta del sistema de archivos.'
  }
  $nombre = 'Drivers-' + (Get-Date -Format 'yyyyMMdd-HHmmss')
  $destino = New-Item -Path $base.FullName -Name $nombre -ItemType Directory -ErrorAction Stop
  Export-WindowsDriver -Online -Destination $destino.FullName -ErrorAction Stop | Out-Null
  $inf = @(Get-ChildItem -LiteralPath $destino.FullName -Filter '*.inf' -Recurse -ErrorAction Stop)
  "Archivos INF encontrados: $($inf.Count)"
  $destino.FullName`),
  ];
})();
if(typeof module!=="undefined") module.exports=scriptsWindows;
