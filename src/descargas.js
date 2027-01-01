// Cada variante declara qué archivo recibirá el usuario. La página del proyecto
// se conserva como alternativa para versiones nuevas y otros sistemas.
const descargas = (() => {
  const github=(repo,version)=>`github.com/${repo}/releases/download/${version}/`;
  const sf="downloads.sourceforge.net/project/";
  const fastfetch=github("fastfetch-cli/fastfetch","2.73.1")+"fastfetch-";
  const naps=github("cyanfish/naps2","v8.6.1")+"naps2-8.6.1-";
  const ms="go.microsoft.com/fwlink/?linkid=";
  const net="aka.ms/dotnet/10.0/";
  const grub=sf+"supergrub2/2.06s4/super_grub2_disk_2.06s4/supergrub2-";
  const mint="pub.linuxmint.io/stable/27/linuxmint-27-";
  const fedora="download.fedoraproject.org/pub/fedora/linux/releases/45/Workstation/";
  const leap="download.opensuse.org/distribution/leap/16.1/offline/Leap-16.1-offline-installer-";
  const testdisk="www.cgsecurity.org/testdisk-7.2.";
  const etcher=github("balena-io/etcher","v2.1.12")+"Etcher-";
  const wd=github("windirstat/windirstat","release/v2.9.3")+"WinDirStat-";
  const seagate="www.seagate.com/content/dam/seagate/migrated-assets/www-content/support-content/downloads/seatools/_shared/downloads/SeaTools";
  const duplicate=github("duplicati/duplicati","v2.4.1.2_stable_2026-11-30")+"duplicati-2.4.1.2_stable_2026-11-30-";
  const rust=github("rustdesk/rustdesk","1.5.5")+"rustdesk-1.5.5-";
  const brave="github.com/brave/brave-browser/releases/latest/download/";
  const libre="download.documentfoundation.org/libreoffice/stable/26.8.4/";
  const mozilla="download.mozilla.org/?product=firefox-latest-ssl&lang=es-AR&os=";
  const vs="update.code.visualstudio.com/latest/";
  const python="www.python.org/ftp/python/3.15.3/python-3.15.3-";
  const node="nodejs.org/dist/v24.24.0/node-v24.24.0";
  const vb="download.virtualbox.org/virtualbox/7.2.24/VirtualBox-7.2.24-175303-";
  const syncthing=github("syncthing/syncthing","v2.2.0")+"syncthing-";
  const restic=github("restic/restic","v0.20.0")+"restic_0.20.0_";
  const dust=github("bootandy/dust","v1.2.8")+"dust-v1.2.8-";
  const win=(label,path)=>["Windows",label,path];
  const linux=(label,path)=>["Linux",label,path];
  const mac=(label,path)=>["macOS",label,path];
  const usb=(label,path)=>["Arranque",label,path];
  const recuperacion=[
    win("Windows x64 · ZIP"),win("Windows x86 · ZIP",testdisk+"win.zip"),
    linux("Linux x64 · TAR.BZ2",testdisk+"linux26-x86_64.tar.bz2"),
    mac("macOS Intel · TAR.BZ2",testdisk+"mac_intel_x86_64.tar.bz2")
  ];
  const paquetes={
    sdio:[win("Solo programa · ZIP","www.glenn.delahoy.com/downloads/sdio/SDIO_2.0.10.898.zip"),
      win("Con paquetes · torrent","www.glenn.delahoy.com/downloads/sdio/SDIO_Update.torrent")],
    rapr:[win("Windows · ZIP",github("lostindark/DriverStoreExplorer","v1.0.75")+"DriverStoreExplorer-v1.0.75.zip")],
    usblog:[win("Windows · ZIP","www.nirsoft.net/utils/usblogview.zip")],
    pinginfo:[win("Windows x64 · ZIP","www.nirsoft.net/utils/pinginfoview-x64.zip"),win("Windows x86 · ZIP","www.nirsoft.net/utils/pinginfoview.zip")],
    disk2vhd:[win("Windows · ZIP","download.sysinternals.com/files/Disk2vhd.zip")],
    h2testw:[win("Windows · ZIP","www.heise.de/ct/Redaktion/bo/downloads/h2testw_1.4.zip")],
    why11:[win("Windows x64 · EXE",github("rcmaehl/WhyNotWin11","2.7.0")+"WhyNotWin11.exe"),
      win("Windows x86 · EXE",github("rcmaehl/WhyNotWin11","2.7.0")+"WhyNotWin11_x86.exe")],
    uniget:[win("Windows x64 · EXE",github("Devolutions/UniGetUI","v2027.1.0")+"UniGetUI.Installer.x64.exe"),
      win("Windows ARM64 · EXE",github("Devolutions/UniGetUI","v2027.1.0")+"UniGetUI.Installer.arm64.exe"),
      win("Windows x64 · ZIP",github("Devolutions/UniGetUI","v2027.1.0")+"UniGetUI.x64.zip"),
      win("Windows ARM64 · ZIP",github("Devolutions/UniGetUI","v2027.1.0")+"UniGetUI.arm64.zip")],
    winutil:[win("PowerShell · PS1",github("ChrisTitusTech/winutil","26.12.13")+"winutil.ps1")],
    usbtree:[win("Windows x64 · ZIP","www.uwe-sieber.de/files/UsbTreeView_x64.zip"),
      win("Windows ARM64 · ZIP","www.uwe-sieber.de/files/UsbTreeView_arm64.zip"),
      win("Windows x86 · ZIP","www.uwe-sieber.de/files/UsbTreeView_Win32.zip")],
    batteryinfo:[win("Windows · ZIP","www.nirsoft.net/utils/batteryinfoview.zip")],
    latencymon:[win("Windows · EXE","www.resplendence.com/download/LatencyMon.exe")],
    fastfetch:[win("Windows x64 · ZIP",fastfetch+"windows-amd64.zip"),
      win("Windows ARM64 · ZIP",fastfetch+"windows-aarch64.zip"),
      mac("macOS universal · ZIP",fastfetch+"macos-universal.zip"),
      linux("Linux x64 · DEB",fastfetch+"linux-amd64.deb"),
      linux("Linux ARM64 · DEB",fastfetch+"linux-aarch64.deb")],
    naps2:[win("Windows x64 · EXE",naps+"win-x64.exe"),
      win("Windows x64 · ZIP portátil",naps+"win-x64.zip"),
      win("Windows ARM64 · EXE",naps+"win-arm64.exe"),
      linux("Linux x64 · DEB",naps+"linux-x64.deb"),
      linux("Linux ARM64 · DEB",naps+"linux-arm64.deb"),
      mac("macOS universal · PKG",naps+"mac-univ.pkg")],
    win11:[win("Crear USB · EXE",ms+"2156295")],
    win10:[win("Crear USB · EXE",ms+"2265055")],
    safety:[win("Windows x64 · EXE"),win("Windows x86 · EXE","go.microsoft.com/fwlink/?LinkId=212733")],
    hptest:[win("Windows · EXE","ftp.hp.com/pub/softpaq/sp174501-175000/sp174968.exe")],
    intel:[win("Windows · EXE","dsadata.intel.com/installer")],
    eval:[win("ISO x64 · Español",ms+"2345734&clcid=0x40A&culture=es-es&country=es")],
    "eval-ltsc":[win("ISO x64 · Español")],
    ubuntu:[linux("ISO x64 · 26.04.1 LTS","releases.ubuntu.com/26.04/ubuntu-26.04.1-desktop-amd64.iso")],
    "ubuntu-server":[linux("ISO x64 · 26.04.1 LTS","releases.ubuntu.com/26.04/ubuntu-26.04.1-live-server-amd64.iso")],
    mint:[linux("ISO x64 · Cinnamon",mint+"cinnamon-64bit.iso"),linux("ISO x64 · Xfce",mint+"xfce-64bit.iso"),linux("ISO x64 · MATE",mint+"mate-64bit.iso")],
    debian:[linux("ISO x64 · Netinst","cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso")],
    fedora:[linux("ISO x64 · Workstation",fedora+"x86_64/iso/Fedora-Workstation-Live-45-1.4.x86_64.iso"),
      linux("ISO ARM64 · Workstation",fedora+"aarch64/iso/Fedora-Workstation-Live-45-1.4.aarch64.iso")],
    zorin:[linux("ISO x64 · Core","mirrors.edge.kernel.org/zorinos-isos/18/Zorin-OS-18.2-Core-64-bit.iso")],
    linuxlite:[linux("ISO x64 · 8.2",sf+"linux-lite/8.2/linux-lite-8.2-64bit.iso")],
    opensuse:[linux("ISO x64 · Leap 16.1",leap+"x86_64.install.iso"),linux("ISO ARM64 · Leap 16.1",leap+"aarch64.install.iso")],
    freedos:[usb("USB · ZIP","download.freedos.org/1.4/FD14-FullUSB.zip"),usb("LiveCD · ZIP","download.freedos.org/1.4/FD14-LiveCD.zip")],
    rufus:[win("Windows x64 · EXE portátil"),win("Windows ARM64 · EXE",github("pbatard/rufus","v4.16")+"rufus-4.16_arm64.exe")],
    ventoy:[win("Windows · ZIP"),linux("Linux · TAR.GZ",github("ventoy/Ventoy","v1.1.19")+"ventoy-1.1.19-linux.tar.gz")],
    hiren:[usb("ISO x64 · WinPE")],
    supergrub:[usb("USB · IMG en ZIP",grub+"2.06s4-multiarch-USB.img.zip"),
      usb("USB clásica · IMG en ZIP",grub+"classic-2.06s4-multiarch-USB.img.zip"),
      usb("ISO clásica · CD",grub+"classic-2.06s4-multiarch-CD.iso")],
    etcher:[win("Windows · EXE",etcher+"2.1.12.Setup.exe"),linux("Linux x64 · ZIP",etcher+"linux-x64-2.1.12.zip"),mac("macOS Intel · DMG",etcher+"2.1.12-x64.dmg"),mac("macOS ARM64 · DMG",etcher+"2.1.12-arm64.dmg")],
    systemrescue:[usb("ISO x64 · 13.04","fastly-cdn.system-rescue.org/releases/13.04/systemrescue-13.04-amd64.iso")],
    rescuezilla:[usb("ISO x64 · Noble",github("rescuezilla/rescuezilla","2.6.2")+"rescuezilla-2.6.2-64bit.noble.iso")],
    memtestplus:[usb("ISO en ZIP · x64","www.memtest.org/download/v9.20/mt86plus_9.20_x86_64.iso.zip"),usb("ISO en ZIP · x86","www.memtest.org/download/v9.20/mt86plus_9.20_i586.iso.zip")],
    bluescreen:[win("Windows x64 · ZIP")],
    adw:[win("Windows · EXE")],
    crystal:[win("Windows · ZIP",sf+"crystaldiskinfo/9.9.6/CrystalDiskInfo9_9_6.zip")],
    speed:[win("Windows · ZIP",sf+"crystaldiskmark/9.0.4/CrystalDiskMark9_0_4.zip")],
    clonezilla:[usb("ISO x64 · Live",sf+"clonezilla/clonezilla_live_stable/3.3.5-12/clonezilla-live-3.3.5-12-amd64.iso")],
    gparted:[usb("ISO x64 · Live","downloads.sourceforge.net/gparted/gparted-live-1.8.1-6-amd64.iso")],
    testdisk:recuperacion,photorec:recuperacion,
    windirstat:[win("Windows x64 · MSI",wd+"x64.msi"),win("Windows ARM64 · MSI",wd+"arm64.msi"),win("Windows x86 · MSI",wd+"x86.msi")],
    smart:[win("Windows · EXE",github("smartmontools/smartmontools","RELEASE_7_5")+"smartmontools-7.5.win32-setup.exe"),
      mac("macOS · DMG",github("smartmontools/smartmontools","RELEASE_7_5")+"smartmontools-7.5.dmg")],
    freefilesync:[win("Windows · EXE","freefilesync.org/download/FreeFileSync_14.14_Windows_Setup.exe"),linux("Linux x64 · TAR.GZ","freefilesync.org/download/FreeFileSync_14.14_Linux_x86_64.tar.gz"),mac("macOS · ZIP","freefilesync.org/download/FreeFileSync_14.14_macOS.zip")],
    duplicati:[win("Windows x64 · MSI",duplicate+"win-x64-gui.msi"),linux("Linux x64 · DEB",duplicate+"linux-x64-gui.deb"),mac("macOS ARM64 · DMG",duplicate+"osx-arm64-gui.dmg"),mac("macOS Intel · DMG",duplicate+"osx-x64-gui.dmg")],
    samsung:[win("Windows · EXE","download.semiconductor.samsung.com/resources/software-resources/Samsung_Magician_Installer_Official_9.0.1.950.exe")],
    seatools:[win("Windows · EXE",seagate+"WindowsInstaller.exe"),linux("Linux x64 · ZIP",seagate+"LinuxX64Installer.zip")],
    eset:[win("Windows x64 · EXE","download.eset.com/com/eset/tools/online_scanner/latest/esetonlinescanner_nt64.exe")],
    updates:[win("Windows x64 · EXE",ms+"121721&arch=x64"),win("Windows x86 · EXE",ms+"121721&arch=x86"),win("Windows ARM64 · EXE",ms+"121721&arch=arm64")],
    rustdesk:[win("Windows x64 · EXE",rust+"x86_64.exe"),linux("Linux x64 · DEB",rust+"x86_64.deb"),mac("macOS ARM64 · DMG",rust+"aarch64.dmg"),mac("macOS Intel · DMG",rust+"x86_64.dmg")],
    brave:[win("Windows x64 · EXE"),win("Windows ARM64 · EXE",brave+"BraveBrowserStandaloneSetupArm64.exe"),linux("Linux x64 · DEB",github("brave/brave-browser","v1.101.68")+"brave-browser_1.101.68_amd64.deb"),mac("macOS universal · DMG",brave+"Brave-Browser-universal.dmg")],
    qbittorrent:[win("Windows x64 · EXE"),mac("macOS · DMG",sf+"qbittorrent/qbittorrent-mac/qbittorrent-5.3.2/qbittorrent-5.3.2.dmg"),
      linux("Linux x64 · AppImage",sf+"qbittorrent/qbittorrent-appimage/qbittorrent-5.3.2/qbittorrent-5.3.2_x86_64.AppImage")],
    sumatra:[win("Windows x64 · EXE"),win("Windows ARM64 · EXE","www.sumatrapdfreader.org/dl/rel/3.6.1/SumatraPDF-3.6.1-arm64-install.exe"),win("Windows x86 · EXE","www.sumatrapdfreader.org/dl/rel/3.6.1/SumatraPDF-3.6.1-install.exe")],
    "7zip":[win("Windows x64 · EXE"),win("Windows x86 · EXE",github("ip7z/7zip","26.07")+"7z2607.exe"),win("Windows ARM64 · EXE",github("ip7z/7zip","26.07")+"7z2607-arm64.exe")],
    libreoffice:[win("Windows x64 · MSI",libre+"win/x86_64/LibreOffice_26.8.4_Win_x86-64.msi"),mac("macOS ARM64 · DMG",libre+"mac/aarch64/LibreOffice_26.8.4_MacOS_aarch64.dmg"),mac("macOS Intel · DMG",libre+"mac/x86_64/LibreOffice_26.8.4_MacOS_x86-64.dmg"),linux("Linux x64 · DEB en TAR.GZ",libre+"deb/x86_64/LibreOffice_26.8.4_Linux_x86-64_deb.tar.gz")],
    firefox:[win("Windows x64 · EXE",mozilla+"win64"),win("Windows x86 · EXE",mozilla+"win"),linux("Linux x64 · TAR.XZ",mozilla+"linux64"),mac("macOS · DMG",mozilla+"osx")],
    vc:[win("Windows x64 · EXE"),win("Windows x86 · EXE","aka.ms/vs/17/release/vc_redist.x86.exe"),win("Windows ARM64 · EXE","aka.ms/vs/17/release/vc_redist.arm64.exe")],
    dotnet:[win("Windows x64 · EXE",net+"windowsdesktop-runtime-win-x64.exe"),
      win("Windows x86 · EXE",net+"windowsdesktop-runtime-win-x86.exe"),
      win("Windows ARM64 · EXE",net+"windowsdesktop-runtime-win-arm64.exe"),
      linux("Linux x64 · TAR.GZ",net+"dotnet-runtime-linux-x64.tar.gz"),
      linux("Linux ARM64 · TAR.GZ",net+"dotnet-runtime-linux-arm64.tar.gz"),
      mac("macOS Intel · PKG",net+"dotnet-runtime-osx-x64.pkg"),
      mac("macOS ARM64 · PKG",net+"dotnet-runtime-osx-arm64.pkg")],
    vlc:[win("Windows x64 · EXE","ftp.osuosl.org/pub/videolan/vlc/3.0.24/win64/vlc-3.0.24-win64.exe"),
      win("Windows x86 · EXE","ftp.osuosl.org/pub/videolan/vlc/3.0.24/win32/vlc-3.0.24-win32.exe"),
      mac("macOS universal · DMG","ftp.osuosl.org/pub/videolan/vlc/3.0.24/macosx/vlc-3.0.24-universal.dmg")],
    everything:[win("Windows x64 · EXE","www.voidtools.com/Everything-1.4.1.1032.x64-Setup.exe"),
      win("Windows x86 · EXE","www.voidtools.com/Everything-1.4.1.1032.x86-Setup.exe"),
      win("Windows x64 · ZIP portátil","www.voidtools.com/Everything-1.4.1.1032.x64.zip")],
    power:[win("Windows x64 · EXE",github("microsoft/PowerToys","v0.103.3622")+"PowerToysUserSetup-0.103.3622.0-x64.exe")],
    uninstall:[win("Windows · EXE",github("BCUninstaller/Bulk-Crap-Uninstaller","v6.3")+"BCUninstaller_6.3.0_setup.exe")],
    vscode:[win("Windows x64 · EXE",vs+"win32-x64-user/stable"),win("Windows ARM64 · EXE",vs+"win32-arm64-user/stable"),linux("Linux x64 · DEB",vs+"linux-deb-x64/stable"),mac("macOS universal · ZIP",vs+"darwin-universal/stable")],
    git:[win("Windows x64 · EXE",github("git-for-windows/git","v2.56.1.windows.2")+"Git-2.56.1.2-64-bit.exe"),win("Windows ARM64 · EXE",github("git-for-windows/git","v2.56.1.windows.2")+"Git-2.56.1.2-arm64.exe")],
    notepad:[win("Windows x64 · EXE",github("notepad-plus-plus/notepad-plus-plus","v8.9.9.1")+"npp.8.9.9.1.Installer.x64.exe"),win("Windows x64 · ZIP portátil",github("notepad-plus-plus/notepad-plus-plus","v8.9.9.1")+"npp.8.9.9.1.portable.x64.zip"),win("Windows ARM64 · EXE",github("notepad-plus-plus/notepad-plus-plus","v8.9.9.1")+"npp.8.9.9.1.Installer.arm64.exe")],
    python:[win("Windows x64 · EXE",python+"amd64.exe"),win("Windows ARM64 · EXE",python+"arm64.exe"),mac("macOS · PKG",python+"macos11.pkg")],
    node:[win("Windows x64 · MSI",node+"-x64.msi"),linux("Linux x64 · TAR.XZ",node+"-linux-x64.tar.xz"),mac("macOS · PKG",node+".pkg")],
    virtualbox:[win("Windows · EXE",vb+"Win.exe"),mac("macOS Intel · DMG",vb+"OSX.dmg"),mac("macOS ARM64 · DMG",vb+"macOSArm64.dmg")],
    gsmart:[win("Windows x64 · ZIP",github("ashaduri/gsmartcontrol","v2.0.2")+"gsmartcontrol-2.0.2-win64.zip"),win("Windows x64 · EXE",github("ashaduri/gsmartcontrol","v2.0.2")+"gsmartcontrol-2.0.2-win64.exe")],
    librehardware:[win("Windows · ZIP",github("LibreHardwareMonitor/LibreHardwareMonitor","v0.9.6")+"LibreHardwareMonitor.zip")],
    czkawka:[win("Windows · ZIP",github("qarmin/czkawka","12.0.2")+"windows_czkawka_gui_gtk_412.zip"),linux("Linux x64 · Interfaz GTK",github("qarmin/czkawka","12.0.2")+"linux_czkawka_gui_x86_64")],
    restic:[win("Windows x64 · ZIP",restic+"windows_amd64.zip"),linux("Linux x64 · BZ2",restic+"linux_amd64.bz2"),mac("macOS Intel · BZ2",restic+"darwin_amd64.bz2"),mac("macOS ARM64 · BZ2",restic+"darwin_arm64.bz2")],
    dust:[win("Windows x64 · ZIP",dust+"x86_64-pc-windows-msvc.zip"),linux("Linux x64 · TAR.GZ",dust+"x86_64-unknown-linux-gnu.tar.gz"),mac("macOS Intel · TAR.GZ",dust+"x86_64-apple-darwin.tar.gz"),mac("macOS ARM64 · TAR.GZ",dust+"aarch64-apple-darwin.tar.gz")],
    localsend:[win("Windows x64 · EXE",github("localsend/localsend","v1.19.1")+"LocalSend-1.19.1-windows-x86-64.exe"),linux("Linux x64 · DEB",github("localsend/localsend","v1.19.1")+"LocalSend-1.19.1-linux-x86-64.deb")],
    sharex:[win("Windows x64 · ZIP",github("ShareX/ShareX","v22.5.0")+"ShareX-22.5.0-portable-x64.zip"),win("Windows x64 · EXE",github("ShareX/ShareX","v22.5.0")+"ShareX-22.5.0-setup-x64.exe")],
    syncthing:[win("Windows x64 · ZIP",syncthing+"windows-amd64-v2.2.0.zip"),linux("Linux x64 · TAR.GZ",syncthing+"linux-amd64-v2.2.0.tar.gz"),mac("macOS universal · ZIP",syncthing+"macos-universal-v2.2.0.zip")],
  };
  for (const id of ["cpuz","processexplorer","procmon","rammap","wiztree","tcpview","autoruns","sysinternals"]) {
    paquetes[id]=[win("Windows · ZIP")];
  }
  function completar(r) {
    if (Object.hasOwn(paquetes,r.id)) {
      r.variants=paquetes[r.id].map(([os,label,path])=>({os,label,format:label,url:r.url,direct:path?"https://"+path:r.direct}));
    }
    if (r.variants) {
      r.direct=r.variants[0].direct;
      r.tags+=" descargar descarga directa "+r.variants.map(v=>v.label).join(" ");
    }
  }
  function disponibles(r,os,consulta="") {
    if (!os && r.os.includes(" ")) {
      const plataforma=consulta.match(/\b(Windows|Linux|macOS)\b/i)?.[1];
      os=r.os.split(" ").find(s=>s.toLowerCase()===plataforma?.toLowerCase());
    }
    return (r.variants||[]).filter(v=>!os||v.os===os);
  }
  function preferida(opciones,consulta) {
    const palabras=consulta.toLowerCase().match(/\b(?:arm64|x64|x86|intel|zip|exe|deb|dmg|msi|portátil|portable|xfce|mate|cinnamon|españa|méxico|spain|mexico)\b/g);
    if (palabras) {
      const coincide=opciones.find(v=>palabras.every(p=>v.label.toLowerCase().includes(p)));
      if (coincide) return coincide;
    }
    return opciones[0];
  }
  return {completar,disponibles,preferida};
})();
if (typeof module!=="undefined") module.exports=descargas;
