// Textos por ID. Los destinos, las licencias y los vínculos entre fichas se comparten.
function catalogoEn(original) {
  const nombres={
    sistemas:"Operating systems", usb:"Boot & USB", diagnostico:"Diagnostics", datos:"Drives & data",
    drivers:"Drivers & BIOS", seguridad:"Security", redes:"Networking", licencias:"Activation",
    reparacion:"Repair", hardware:"Hardware", software:"Software", desarrollo:"Development"
  };
  const titulos={
    macos:"macOS installers", "archive-soft":"Software archive", "eval-ltsc":"Windows 11 LTSC · Evaluation",
    macusb:"macOS bootable USB", media:"Windows installation media", appletest:"Apple Diagnostics",
    rst:"Intel RST and VMD", intelcenter:"Intel downloads", bitlocker:"BitLocker recovery",
    bitbackup:"BitLocker key backup", updates:"Defender definitions", packetloss:"Packet Loss Test",
    wifi:"Fix Wi-Fi", ping:"Troubleshooting with ping", ipconfig:"IP configuration",
    activate:"Activate Windows", key:"Windows product key", reactivate:"Hardware changes",
    acterror:"Activation errors", officeactivate:"Office activation", startup:"Startup Repair",
    winre:"Windows recovery", sfc:"DISM and SFC", bsod:"Blue screen errors", screen:"Black screen",
    audio:"Audio problems", update:"Fix Windows Update", printer:"Printer problems", queue:"Print queue",
    reinstall:"Reinstall Windows", macrecovery:"macOS Recovery", nopower:"No power", post:"POST failure",
    battery:"Battery health", swollen:"Swollen battery", kingston:"Kingston product finder",
    macboot:"Mac startup options", office:"Microsoft 365 and Office",
    "ps-equipo":"PC specifications", "ps-programas":"Installed software list",
    "ps-dispositivos":"Devices with errors", "ps-reinicios":"Restart history",
    "ps-bateria":"Battery report", "ps-drivers":"Driver backup"
  };
  const descripciones={
    win11:"Use Microsoft’s tool to create a Windows 11 installation USB or save an ISO.",
    archive:"Find older operating systems, ISO images and vintage software.",
    win10:"Create a Windows 10 USB or ISO with Microsoft’s tool. Standard support has ended.",
    ubuntu:"Install Linux or test hardware from a live desktop USB.",
    mint:"Choose Cinnamon, MATE or Xfce to give an older laptop a lighter desktop.",
    macos:"Get a compatible installer from Apple to reinstall macOS.",
    debian:"Installation images for servers, desktops and lab computers.",
    fedora:"Try Fedora on recent hardware to check compatibility.",
    chromeos:"Check certified models and prepare a USB installer for testing.",
    freedos:"A free DOS environment for legacy software and manufacturer utilities.",
    eval:"Windows Server 2025 evaluation ISO for labs and server testing.",
    "archive-soft":"Browse preserved collections of utilities, CD-ROMs and classic operating systems.",
    winarm:"Microsoft’s Windows 11 ISO for PCs with a 64-bit ARM processor.",
    "eval-ltsc":"Official 64-bit Windows 11 Enterprise LTSC 2024 evaluation ISO for lab use. Spanish (Spain).",
    zorin:"A Linux desktop with a familiar layout for Windows users. Choose Core for the free edition.",
    linuxlite:"Lightweight Linux desktop. Test sound, networking and video from the USB first.",
    opensuse:"Choose Leap for stable releases or Tumbleweed for rolling updates.",
    "ubuntu-server":"Set up a file server or a virtual lab with a Linux system without a desktop.",
    ltsc10:"64-bit 21H2 ISO from the Internet Archive community. Verify file integrity and licensing before use.",
    ltsc11:"64-bit 24H2 ISO from the Internet Archive community. Verify file integrity and licensing before use.",
    rufus:"Create a bootable USB drive from a Windows or Linux ISO image.",
    ventoy:"Boot several ISO images from a single multiboot USB drive.",
    hiren:"A rescue environment with diagnostic and data recovery tools.",
    etcher:"Write system images to USB drives or SD cards and verify the result.",
    systemrescue:"Recover files and inspect partitions from live Linux without starting Windows.",
    macusb:"Apple’s guide to creating a bootable macOS installer on an external drive.",
    media:"Follow Microsoft’s instructions to prepare an installation or recovery USB.",
    supergrub:"Find installed operating systems when the boot menu fails. Choose a USB or CD image.",
    usbtree:"See which USB port a device uses and the link speed it negotiated.",
    batteryinfo:"Check a laptop battery’s design and full charge capacities without installing software.",
    latencymon:"Investigate audio pops and dropouts in Windows. Check licensing for professional use.",
    fastfetch:"Identify the operating system, CPU, memory and graphics from a terminal.",
    crystal:"Check HDD and SSD health, temperature and SMART data.",
    cpuz:"Identify the processor, motherboard and RAM modules.",
    hwinfo:"Monitor CPU and GPU sensors, voltages and temperatures in real time.",
    memtest:"Test RAM from a USB drive to catch intermittent errors.",
    memtestplus:"Open source RAM test for BIOS and UEFI systems.",
    gpuz:"Check your graphics card model, memory and sensor readings.",
    bluescreen:"Read Windows minidumps and see which drivers were involved in a blue screen crash.",
    occt:"Run stability tests to isolate CPU, graphics or memory errors.",
    appletest:"Identify hardware faults and look up diagnostic codes on a Mac.",
    processexplorer:"Find the process using system resources or keeping a file open.",
    procmon:"Log file, process and registry activity to investigate errors.",
    rammap:"Break down physical memory and cache use in Windows.",
    eizo:"Test a monitor for dead pixels, uniformity, color and contrast in your browser.",
    speed:"Measure read and write speeds on a healthy drive.",
    hptest:"Test HP hardware, including the battery, storage and memory.",
    testdisk:"Find lost partitions and inspect damaged partition tables.",
    photorec:"Recover deleted photos and documents from a drive or SD card by file content, even when folders are gone.",
    rescuezilla:"Clone a drive or restore a disk image using a graphical interface from USB.",
    clonezilla:"Create and restore disk or partition images to migrate systems.",
    gparted:"Inspect and resize partitions from a standalone environment.",
    ddrescue:"Read the manual for imaging a drive with read errors.",
    wiztree:"Find files and folders taking up disk space.",
    windirstat:"Explore a visual map of disk space by file and folder.",
    smart:"Read SMART logs and drive diagnostics from the command line.",
    freefilesync:"Compare folders and prepare copies of the user’s files.",
    duplicati:"Schedule encrypted backups and test restores.",
    samsung:"Check firmware, drive health and migration options for Samsung SSDs.",
    seatools:"Run manufacturer diagnostics on internal and external Seagate drives.",
    intel:"Detect graphics, Wi-Fi and Bluetooth driver updates for Intel hardware.",
    nvidia:"Select your GPU family and download the appropriate driver.",
    amd:"Drivers for Radeon graphics, Ryzen processors and AMD chipsets.",
    catalog:"Look up drivers by hardware ID and updates by KB number.",
    lenovo:"Find BIOS updates, drivers and manuals by model or serial number.",
    dell:"Find drivers, manuals and diagnostics by service tag.",
    hp:"Drivers and firmware for HP laptops, desktops and printers.",
    asus:"Get utilities, BIOS updates and drivers for ASUS laptops and motherboards.",
    acer:"Find the right package by model, serial number or SNID.",
    gigabyte:"Match BIOS updates and drivers to your motherboard model and revision.",
    msi:"Find BIOS updates, manuals and software for MSI laptops and motherboards.",
    brother:"Printing and scanning packages, manuals and support by model.",
    epson:"Drivers and manuals for Epson printers, scanners and EcoTank devices.",
    rst:"What to check when Windows Setup cannot find the SSD on an Intel system.",
    intelcenter:"Manually find network, graphics and storage drivers for offline use.",
    adw:"Find adware, toolbars and unwanted programs in Windows.",
    safety:"Run a one-time scan to find and remove malware in Windows.",
    bitlocker:"Help the Microsoft account owner locate their BitLocker recovery key.",
    bitbackup:"Check where the recovery key is stored before changing hardware or boot settings.",
    defender:"Choose a scan type and review Windows protection history.",
    eset:"Get a second opinion when a computer shows signs of infection.",
    virustotal:"Look up the reputation of a URL or a suspicious file’s hash.",
    ransom:"Identify the ransomware family and check available recovery tools.",
    updates:"Download security definitions to update offline computers.",
    meter:"Measure response time and variation between samples in your browser.",
    packetloss:"Detect missing or late packets on a connection with brief dropouts.",
    wifi:"Troubleshoot a missing wireless network or Wi-Fi connected without internet access.",
    fast:"Test download speed, upload speed and latency in your browser.",
    cloudflare:"Compare latency, jitter and packet loss. Opening this test may use up to 200 MB.",
    tcpview:"Identify local programs with active TCP or UDP connections.",
    ping:"Microsoft’s guide to checking connectivity and response times.",
    ipconfig:"Check the IP address, default gateway and DNS servers in Windows.",
    rustdesk:"Provide remote support in a session agreed with the client.",
    mas:"The MAS repository and its documentation on Windows and Office activation.",
    activate:"Identify the installed edition and check the digital license or product key.",
    key:"Find the original product key based on how Windows was purchased.",
    reactivate:"Reactivate Windows with a linked license after replacing hardware.",
    acterror:"Look up a Windows activation error code and how to resolve it.",
    officeactivate:"Resolve unlicensed product warnings and account problems in Microsoft 365.",
    startup:"Try Startup Repair from the recovery environment when Windows fails to boot.",
    winre:"Compare System Restore, removing updates and reinstalling Windows.",
    sfc:"Check and repair damaged Windows components and system files.",
    bsod:"Investigate Windows stop codes and unexpected restarts.",
    screen:"Check video output, cables and drivers when a PC has no display.",
    audio:"Check the selected output and drivers when there is no sound.",
    update:"Troubleshoot errors downloading and installing Windows updates.",
    printer:"Check the connection, status and driver when Windows cannot find the printer.",
    queue:"Clear stuck print jobs that are holding up new documents.",
    autoruns:"Review the services and programs that load when Windows starts.",
    reinstall:"Choose what to keep and how to reinstall Windows from installation media.",
    macrecovery:"Reinstall macOS from Recovery on an Intel or Apple silicon Mac.",
    mbr:"Check the requirements to convert a Windows system disk from MBR to GPT.",
    nopower:"Distinguish power problems from boot failures on a Dell desktop or laptop.",
    post:"Follow Dell’s diagnostics for a PC that powers on but fails its self-test.",
    ifixit:"Illustrated laptop disassembly and parts replacement guides by make and model.",
    ifixmac:"Identify a Mac and look up repair procedures by component.",
    battery:"Check a laptop battery’s design capacity and current charge.",
    swollen:"Read iFixit’s precautions for a bulging case or swollen battery.",
    kingston:"Find RAM and SSDs compatible with a specific computer model.",
    ark:"Verify socket, memory type and integrated graphics for Intel processors.",
    pcpart:"Check component compatibility when planning a PC build or upgrade.",
    macboot:"Find startup keys and options for your Mac’s processor.",
    naps2:"Scan to PDF and test a multifunction printer outside the vendor’s software.",
    brave:"A browser for everyday use with built-in ad and tracker blocking.",
    ublock:"Block ads and trackers in Firefox with this extension from Mozilla’s store.",
    "ublock-lite":"Raymond Hill’s ad blocker for Chrome. Its controls differ from the Firefox extension.",
    qbittorrent:"Download authorized files such as Linux ISOs through peer-to-peer sharing.",
    sumatra:"Open PDFs, manuals and EPUB books on computers with limited resources.",
    ninite:"Select several apps to install together on a freshly prepared PC.",
    "7zip":"Create ZIP and 7z archives, extract RAR files or browse an ISO without mounting it.",
    sysinternals:"Microsoft’s collection of utilities for investigating Windows issues.",
    office:"Install or reinstall Word, Excel and other apps from the owner’s account.",
    libreoffice:"Work with documents, spreadsheets and presentations.",
    vlc:"Play audio and video in a wide range of formats.",
    everything:"Find files and folders by name on Windows drives.",
    power:"Arrange windows, rename files and extract text.",
    firefox:"Full installers by operating system, architecture and language.",
    vc:"Restore missing Microsoft runtime libraries required by applications.",
    dotnet:"Run apps that require .NET 10. Includes Desktop Runtime on Windows. See Versions for other editions.",
    uninstall:"Uninstall apps in batches and review leftovers from earlier installations.",
    vscode:"Review scripts, logs and configuration files in a code editor.",
    git:"Keep track of changes to repair scripts and configuration files.",
    notepad:"Read logs and edit text files with syntax highlighting.",
    python:"Install a Python interpreter to automate repetitive tasks.",
    node:"Run local utilities and web projects with this JavaScript runtime.",
    virtualbox:"Create virtual machines to test operating systems and reproduce issues.",
    librehardware:"Compare load, clock speed and temperature when the PC slows down.",
    gsmart:"Inspect SMART history and drive errors in a graphical interface.",
    f3:"Check the advertised capacity of an SD card or USB drive using test data.",
    czkawka:"Find duplicate files in two photo folders and compare them before deleting copies.",
    restic:"Back up files from the command line and restore earlier versions.",
    dust:"See which folders use the most disk space from a terminal.",
    iperf:"Measure local network speed between two computers independently of internet speed.",
    localsend:"Transfer files between devices on the same network without a cloud account.",
    syncthing:"Keep folders in sync across computers in the repair shop.",
    sharex:"Document an intermittent error by capturing part of the screen.",
    sdio:"Install missing network drivers offline after reinstalling Windows. Prepare the driver packs in advance.",
    ddu:"Remove leftover graphics drivers when a normal NVIDIA, AMD or Intel uninstall fails.",
    unattend:"Generate an XML file to reuse language, keyboard and other Windows Setup choices.",
    h2testw:"Check whether a USB drive or microSD card can store and read back its advertised capacity.",
    fabs:"Migrate data and settings from multiple Windows profiles on another drive. Paid software.",
    disk2vhd:"Convert a physical Windows installation to a virtual disk to test a legacy app.",
    usblog:"Identify which device disconnects when Windows plays the USB disconnect sound.",
    pinginfo:"Ping the router and an internet host together to locate intermittent connection drops.",
    rapr:"Identify and export third-party drivers before reinstalling Windows.",
    why11:"Find which Windows 11 requirement the PC misses, from the TPM to the processor.",
    uniget:"Save a selection of programs to install together on the next PC.",
    winutil:"Reuse a selection of Windows apps and settings from a PowerShell interface.",
    "ps-equipo":"Check the model, CPU, RAM per module and free disk space before quoting an upgrade.",
    "ps-programas":"Record installed applications and versions to plan a clean reinstall.",
    "ps-dispositivos":"Identify devices with missing drivers or disabled devices after installing Windows.",
    "ps-reinicios":"Review the last 14 days and distinguish requested restarts from unexpected shutdowns.",
    "ps-bateria":"Generate a Windows battery report to compare design and full charge capacity.",
    "ps-drivers":"Export third-party drivers to a new folder before formatting the drive."
  };
  const ltsc="Choose the media language. Compare the file with a trusted reference from the license holder. Prefer the organization’s own media for client PCs. TecnoKit only checked that the link responded.";
  const notas={
    archive:"Community archive. Check each image’s source, license and checksum. Prefer the manufacturer’s image for client PCs.",
    win10:"Standard support for Windows 10 has ended. Check the edition and security coverage before choosing it for daily use.",
    "archive-soft":"Sources and permissions vary across third-party uploads. Check both before using a file.",
    "eval-ltsc":"Evaluation copy. For production, use media that matches the device license.",
    ltsc10:ltsc, ltsc11:ltsc,
    rufus:"Choose the architecture of the PC creating the USB. Writing the image erases the selected drive. Confirm its identity and capacity.",
    ventoy:"Choose the system you will use to prepare the USB. The initial installation may erase the drive.",
    hiren:"Large ISO image for x64 systems. Compare the hash with the one published by the project.",
    supergrub:"For USB, extract the IMG file from the ZIP and write it to an empty drive. Try the classic image if the main edition fails.",
    usbtree:"Test the same drive through the hub and directly on the PC. If it changes from High-Speed to SuperSpeed, repeat with another cable. Link speed alone cannot tell you the actual write speed.",
    batteryinfo:"Compare Designed Capacity and Full Charged Capacity for the same battery. Some devices omit readings. Keep the serial number private.",
    latencymon:"Repeat the affected playback and compare it with a period without dropouts. A single latency spike cannot establish a driver fault. Check the professional edition for shop use.",
    fastfetch:"Open a terminal in the program folder and run fastfetch. Check the output before sharing it. It may include the username and computer name.",
    occt:"Check cooling and commercial licensing first. Stop if temperatures become abnormal.",
    speed:"This test writes to the drive. Avoid it if files need recovery or the drive shows signs of failure.",
    hptest:"For supported HP devices running Windows. Confirm your model with HP. For preboot tests, look for the UEFI edition on their site.",
    testdisk:"This package also includes PhotoRec. Work on a copy and recover files to a separate drive.",
    photorec:"On Windows, the TestDisk ZIP includes PhotoRec and its graphical interface, QPhotoRec. Work from an image and save files to another drive. Names and folders may be lost.",
    ddrescue:"If there are mechanical noises, disconnects or irreplaceable files, stop testing and contact a recovery lab.",
    wiztree:"Check the license terms for commercial use.",
    rst:"ASUS guide. For other brands, find the driver for the exact model. Back up an installed system before changing its storage controller mode.",
    safety:"Choose your Windows architecture. Use a fresh copy and review the scan results.",
    bitlocker:"The key is private. Have the owner enter it and keep it out of logs and notes.",
    virustotal:"Use the hash. Never submit client files, private addresses or links containing credentials.",
    ransom:"Isolate the affected computer and preserve a copy. Keep confidential material private.",
    meter:"Select Start ping test. Record the server, ping and jitter in ms. Repeat over Ethernet and Wi-Fi with the same server. This measures the path to the test server using WebSockets. Command-line ping uses a different protocol.",
    packetloss:"Choose a nearby server and repeat with the same settings. Separate missing packets from late arrivals. The test may fail to start if WebRTC is blocked.",
    cloudflare:"Ask permission first, especially on metered networks. Compare idle latency with upload and download latency. If uploads increase latency, get permission to pause syncing and repeat the call.",
    rustdesk:"Use a temporary, authorized session. Disconnect when finished.",
    mas:"Independent third-party project, unaffiliated with Microsoft. It does not grant licenses. Check the client’s permissions and review scripts before use.",
    mbr:"Back up data and recovery keys. Check UEFI compatibility before converting.",
    swollen:"Stop using and charging the device. Never press or puncture the battery. Leave handling to trained personnel.",
    naps2:"Use a test sheet without personal data. If Windows sees the scanner, compare WIA and TWAIN profiles when both are available. Check the preview before saving.",
    brave:"Test the client’s usual sites. If one fails, review protections for that site only.",
    ublock:"Open the link in Firefox and confirm that the author is Raymond Hill. For Chrome, look for uBlock Origin Lite.",
    qbittorrent:"Use authorized material only. Agree on the folder and upload limits with the owner. Sharing may continue after the download finishes.",
    ninite:"Check the professional use terms before using it on client computers.",
    firefox:"These direct downloads are in Spanish (Argentina). Open Versions to choose another language.",
    vc:"Choose the architecture required by the app. A 32-bit program may need x86 even on 64-bit Windows.",
    dotnet:"Check the name and version in the error message. Apps requiring .NET Framework, ASP.NET Core or a previous release may need a different download.",
    librehardware:"Take a reading at idle and another when opening the same app. A missing reading may mean the sensor is unsupported. Stop applying load if the computer shuts down.",
    gsmart:"Read the log first. Some USB adapters hide SMART data. If the drive disconnects, makes noise or holds data at risk, stop before running a self-test.",
    f3:"Use only empty media you can erase. F3 writes data and some functions destroy partitions. If the test fails, repeat with another reader before blaming the card.",
    czkawka:"Compare contents and check paths. Similar photos may be different edits. Keep the backup outside the search.",
    restic:"Test a folder restore with the owner before relying on the backup. Agree who keeps the repository password.",
    dust:"Compare the fastest-growing directories with the backup destination. Unreadable folders may be missing from the total.",
    iperf:"Use two authorized devices on the local network. Keep one wired and repeat from the same location. End the test when done.",
    localsend:"Verify the recipient’s name with a test file free of personal data. Guest network isolation can block the connection.",
    syncthing:"Test with a disposable folder. Deletions can sync too. Keep an independent backup and remove temporary links before handover.",
    sharex:"With the owner’s permission, choose local storage and disable automatic uploads. Crop out private information before sharing.",
    sdio:"The ZIP contains only the app. The torrent includes driver packs and may take tens of GB. Prefer manufacturer drivers and avoid bulk updates to working devices.",
    ddu:"Prepare the correct driver and a restore point. Follow Wagnardsoft’s Safe Mode instructions. Avoid routine cleanup.",
    unattend:"Keep drive selection manual. Never enter client keys or passwords. Review the XML and test it in a virtual machine first.",
    h2testw:"This test writes to the drive. Recover data first and use only empty, expendable media. Repeat errors with another reader.",
    fabs:"Requires a license. Get permission for each profile and identify cloud-only data. Reinstall programs separately.",
    disk2vhd:"Use healthy drives. Volumes with active BitLocker are unsupported. The copy contains client data. Check licensing and any dependencies on physical hardware.",
    usblog:"Logs changes while open. Remove serial numbers before sharing the log.",
    pinginfo:"Choose authorized hosts that answer ping. Some devices limit replies. Confirm dropouts in the affected app.",
    rapr:"Export complete packages. A CSV only lists drivers. A package with no associated device may still be needed.",
    why11:"Confirm results with the manufacturer. Before touching firmware, verify that the owner has access to BitLocker recovery.",
    uniget:"Installation packages do not save personal data or licenses. Review each app’s source and terms.",
    winutil:"External script with administrator privileges. Read the PS1 first. Avoid applying entire profiles or disabling protections on a client PC."
  };
  const ejemplos={
    sdio:["No Wi-Fi or Ethernet on a laptop","Put the network driver packs on your USB before leaving. On the offline PC, confirm the adapter model, install only the missing driver and retest after rebooting."],
    unattend:["Three PCs with the same keyboard","Save the Latin American layout and region in autounattend.xml. Leave accounts and partitions for each PC. Place the file at the root of the installation USB."],
    usblog:["A USB chime every five minutes","Keep the log open until you hear the sound. Match the time to the device that disconnected. Test without the hub, then with another cable, changing one thing at a time."],
    rapr:["Windows flags an incompatible driver","Find the INF and compare vendor, version and device. Export the package before looking for a replacement. Avoid deleting every driver marked unused."],
    uniget:["Installing the same eight apps repeatedly","Export your usual app selection. Import it on another PC, remove anything the client did not request and review missing packages."],
    fabs:["The old PC won’t boot but the drive is readable","If healthy, connect it as a secondary drive. Select authorized profiles and check a folder and bookmarks at the destination with the client before removing the disk."],
    winutil:["Repeating a Windows setup","Choose apps on a test PC and export the configuration. Review the JSON and exclude unnecessary service and security changes before reuse."],
    ddu:["Black screen after a graphics update","Consider DDU if the basic driver restores the display and a regular reinstall failed. Retest with a stable manufacturer driver before replacing the card."],
    pinginfo:["Calls drop despite a good speed test","Monitor the gateway and an external host together. If both fail, try Ethernet. If only the external host fails, try another before blaming the ISP."],
    disk2vhd:["A business app runs on an old PC","Save the boot and Windows volumes to another drive. Try a copy in an isolated virtual machine and verify the app with the owner before retiring the PC."],
    h2testw:["Photos become corrupted as the microSD fills up","On an empty card, choose all available space and run the write and verify test. Suspect the card if errors start at the same capacity in two readers."],
    why11:["Windows says the PC is incompatible","Record the exact requirement that fails. A disabled TPM and an unsupported CPU call for different decisions. Verify the model before quoting an upgrade."],
    photorec:["The card prompts for formatting","If the client deleted photos and you already have a card image, PhotoRec can identify files by content. To preserve folders on a lost partition, first try TestDisk on the copy."],
    czkawka:["Two copies of the same album","After moving two backups to an SSD, add both folders to the duplicate search. Compare contents and show the owner before deleting anything."],
    restic:["A document was overwritten","If restic backups exist, select an earlier snapshot and restore the document to another folder. Otherwise see the file recovery guide."],
    dust:["The drive keeps filling up","After clearing space, run dust in the user folder if it fills again. Check whether downloads or backups are growing. For a graphical view, try WinDirStat."],
    gsmart:["Folders open slowly","Review the error log and the drive’s reported status. A passing result alone cannot rule out a fault."],
    librehardware:["A laptop slows down","Keep sensors visible during the usual task. Note whether temperature rises and clock speed drops under the same load."],
    iperf:["The local network can also be at fault","Compare transfer speed between two authorized devices with internet speed. If both drop, investigate the local connection first."],
    f3:["A 128 GB card loses files as it fills","F3 writes and reads test data on empty, expendable media. This helps distinguish fake capacity from an isolated copy error."]
  };
  const lecturas={
    "ps-equipo":"The table lists the modules reported by firmware. Check the model’s manual for free slots or soldered memory.",
    "ps-programas":"Use 64-bit PowerShell. Reads uninstall entries for the PC and current user. Store and portable apps may be missing. Licenses and installers are not copied.",
    "ps-dispositivos":"Code 28 means the driver is missing. Code 22 means the device is disabled. Review each case in Device Manager before changing it.",
    "ps-reinicios":"Events 41 and 6008 may describe the same outage. Event 1074 records a shutdown or restart request. The timestamp can reflect the next boot. These events alone cannot prove a power supply fault.",
    "ps-bateria":"Open the returned path. Under Installed batteries, use the TecnoKit calculator to compare Design Capacity and Full Charge Capacity. The report may contain the PC name and serial numbers. Delete it when finished.",
    "ps-drivers":"Run 64-bit Windows PowerShell as administrator. Enter an existing folder on a separate drive with free space. Check for the necessary INF files before erasing the original drive. Vendor apps are excluded."
  };
  const palabras={
    win11:"reinstall windows 11 bootable usb installer", crystal:"disk drive health check",
    update:"windows 10 11 won’t update installation fails",
    usblog:"usb keeps disconnecting disconnects randomly sound device disconnected",
    sdio:"no internet after reinstall missing network drivers wifi ethernet offline",
    h2testw:"fake flash drive capacity test", ddu:"remove graphics card driver safe mode",
    why11:"windows 11 compatibility check requirements", unattend:"unattended windows install",
    "ps-equipo":"inventory computer specs system information memory storage",
    "ps-dispositivos":"unknown device manager code 28 22 missing driver",
    "ps-reinicios":"event viewer unexpected reboot power failure"
  };
  const familiasEn={
    testeo:"Testing & rescue", otros:"Other systems", basicos:"After installation", oficina:"Office & media",
    archivos:"Files", tecnico:"Utilities", iso:"Systems & tests", apps:"Software"
  };
  const tareas={
    "Revisar el equipo":["Inspect a PC","Identify components and check the drive, sensors and ports."],
    "Atajos de taller":["Repair shortcuts","Open a card to see a practical example and the discussion behind it."],
    "Scripts de PowerShell":["PowerShell scripts","Review the code, permissions and expected output before copying."],
    "Investigar lentitud y bloqueos":["Troubleshoot slowdowns and freezes","Compare the PC at idle and when the problem occurs."],
    "Rescatar datos y migrar discos":["Recover data and migrate drives","Identify source and destination by model and capacity. Recover files to another drive."],
    "Arrancar desde USB":["Boot from USB","Test the media on another PC until the boot menu appears. Exit without installing."],
    "Aislar problemas de red":["Isolate network problems","Compare Ethernet and Wi-Fi against the same local device before testing internet speed."]
  };
  function formato(s) {
    return s.replace("Crear USB","Create USB").replace("Español","Spanish").replace("España","Spain")
      .replace("México","Mexico").replace(",",".").replace("portátil","portable").replace(" en "," in ")
      .replace("USB clásica","Classic USB").replace("ISO clásica","Classic ISO").replace("Interfaz GTK","GTK interface")
      .replace("Solo programa","App only").replace("Con paquetes","With packs");
  }
  const lista=original.lista.map(r=>{
    const id=r.id;
    const item={...r,title:titulos[id]||r.title,desc:descripciones[id],note:notas[id]||""};
    if (r.example) item.example=[...ejemplos[id],r.example[2]];
    if (r.variants) item.variants=r.variants.map(v=>{
      const lang=id==="firefox"?" · Spanish":"";
      return {...v,label:formato(v.label)+lang,format:formato(v.format)+lang};
    });
    if (r.script) {
      item.lectura=lecturas[id];
      item.permisos=id==="ps-drivers"?"Administrator":"Standard user";
      item.efecto=id==="ps-drivers"?"Writes to the selected folder":id==="ps-bateria"?"Creates a temporary HTML file":"Read-only";
      item.script=r.script.replace(r.title,item.title).replace(r.permisos,item.permisos).replace(r.efecto,item.efecto)
        .replace("Modelo =","Model =").replace("Libre_GiB","Free_GiB").replace("'Codigo'","'Code'")
        .replace("Sin dispositivos con error informado.","No device errors reported.")
        .replace("Sin eventos coincidentes en los últimos 14 días.","No matching events in the last 14 days.")
        .replace("Windows no pudo generar el informe de batería.","Windows could not generate the battery report.")
        .replace("Se necesita Windows PowerShell como administrador.","Run Windows PowerShell as administrator.")
        .replace("Carpeta de destino en otra unidad","Destination folder on a separate drive")
        .replace("Cancelado.","Canceled.").replace("Elegí una carpeta del sistema de archivos.","Choose a file system folder.")
        .replace("Archivos INF encontrados","INF files found");
    }
    item.tags=[r.tags,palabras[id],item.example?.[0],r.direct?"direct download":"",item.variants?.map(v=>v.label).join(" ")].join(" ");
    return item;
  });
  const mapear=(obj,fn)=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,fn(k,v)]));
  const categorias=mapear(original.categorias,(id,[,icon,color])=>[nombres[id],icon,color]);
  const familias=mapear(original.familias,(page,grupos)=>mapear(grupos,(id,[label,ids])=>
    [id==="taller"?(page==="recursos"?"Repair shortcuts":"Repair tools"):familiasEn[id]||label,ids]));
  const grupos=original.grupos.map(g=>{
    if (g.tip) {
      const [title,tip]=tareas[g.title];
      return {...g,title,tip};
    }
    const cat=lista.find(r=>r.id===g.ids[0]).cat;
    return {...g,title:nombres[cat]};
  });
  return {...original,lista,categorias,familias,grupos};
}
if (typeof module!=="undefined") module.exports=catalogoEn;
