function tallerEn(original) {
  const pruebas={
    teclado:{
      title:"Keyboard test",slug:"keyboard-test",tituloWeb:"Online keyboard test for desktops and laptops",
      tags:"keyboard keys typing laptop key presses not working isn’t doesn’t work stuck combinations",
      desc:"Check which physical keys your browser detects, individually and together.",
      uso:"Press and release one key at a time, then try the combination that fails. Check whether a key stays highlighted after you release it.",
      lectura:"Browsers report the physical position of many keys. Printed letters can differ by layout. If a combination is missing, check whether the operating system reserves it before diagnosing a keyboard fault."
    },
    sonido:{
      title:"Stereo sound test",slug:"stereo-sound-test",tituloWeb:"Left and right stereo sound test",
      tags:"audio sound speakers headphones left right channels stereo",
      desc:"Play a short tone on each side to test your speakers or headphones.",
      uso:"Start at low volume. Choose the output you want to test and listen to each channel separately. Repeat with known-good headphones.",
      lectura:"If both channels work here but a call fails, check the output selected in that app. If the tone plays on both sides, check the device’s mono audio setting."
    },
    pantalla:{
      title:"Screen test",slug:"dead-pixel-test",tituloWeb:"Screen and dead pixel test",
      tags:"display monitor colors dead pixels stuck spots panel",
      desc:"Cycle through six solid colors to find fixed points and patches.",
      uso:"Use normal brightness and cycle through white, black, red, green, blue and gray. Look for a dot that stays in the same place as the color changes.",
      lectura:"A dot visible on only one color may be a subpixel. Compare another image and rule out dirt. Use the visual test to record observations. Warranty coverage depends on the manufacturer’s terms."
    },
    mouse:{
      title:"Mouse test",slug:"mouse-double-click-test",tituloWeb:"Mouse button, double-click and wheel test",
      tags:"mouse buttons double click wheel scrolling",
      desc:"Count clicks, check the intervals between them and verify scroll direction.",
      uso:"Click slowly ten times in the test area and compare with the left button count. Repeat for the right and middle buttons and try the wheel.",
      lectura:"If events outnumber clicks, repeat with another port and mouse. A short interval alone cannot confirm a fault. The wheel test reports direction only."
    },
    bateria:{
      title:"Battery health",slug:"battery-health-calculator",tituloWeb:"Laptop battery health calculator",
      tags:"capacity laptop wear battery report powercfg",
      desc:"Compare design capacity with full charge capacity from your battery report.",
      uso:"In the Windows report, find Design Capacity and Full Charge Capacity for the same battery. Enter both values in mWh without thousands separators. Your browser handles the calculation locally.",
      lectura:"Divide full charge capacity by design capacity and multiply by 100. For 38,000 and 50,000 mWh the result is 76%. This ratio alone cannot tell you the current charge or how many hours the battery will last."
    },
    copia:{
      title:"File transfer time",slug:"file-transfer-time",tituloWeb:"File copy time calculator",
      tags:"copy clone transfer backup migration speed disk network duration",
      desc:"Estimate how long a transfer will take at the observed speed.",
      uso:"Enter the size in decimal GB and the sustained speed. Choose MB/s for a File Explorer reading or Mbps for a rate in megabits per second.",
      lectura:"At 80 MB/s, copying 120 GB takes about 25 minutes. At 80 Mbps, the same transfer takes about 3 h 20 min. Many small files or variable speeds can increase that time."
    }
  };
  const consejos={
    adaptador:["A USB adapter can hide SMART data","drive health enclosure SATA NVMe",
      "If attributes are missing, try the adapter with a known-good drive. If it still reports nothing, switch to a compatible adapter before interpreting the result.",
      "An empty report leaves drive health unknown. Stop testing if the drive disconnects or clicks."],
    clonado:["How to spot an incomplete clone","migrate SSD HDD boot Windows",
      "Power off. If the model allows you to safely isolate the original, boot with only the SSD connected. Perform two cold boots before returning the PC.",
      "If it only starts with both drives, check the boot partitions and UEFI order. Keep the original intact."],
    lector:["Try another reader before returning a microSD card","fake flash drive capacity corrupted photos",
      "With an empty, expendable card, compare a full write and read in two readers. A 100 MB copy cannot reveal what happens past the real capacity.",
      "If the error follows the reader, retry with a known-good one. Reserve write tests for media you can afford to lose."],
    red:["Test Wi-Fi independently of your ISP","slow internet LAN Ethernet speed drops",
      "Keep one computer wired to the router as a local reference. Compare the laptop over Ethernet and Wi-Fi, first near the router and then in its usual location.",
      "If speed drops only at the desk, check the wireless link there. Internet tests introduce other variables."],
    calor:["Averages can hide a clock speed drop","CPU temperature slow laptop",
      "Record clock speed, load and temperature when starting the usual task. Compare with the same task a few minutes later without adding stress.",
      "Lower clocks under lighter loads are normal. If clocks fall under steady load, also check the power plan and charger."],
    impresion:["The printer came back with a new IP","queue printer offline DHCP",
      "Print a network sheet from the panel and compare its IP with the queue’s TCP/IP port. Confirm the model and name before changing the port.",
      "If they stopped matching after a router restart, get permission to correct the queue and request a DHCP reservation from the administrator."],
    fondo:["Does the line show up in a screenshot?","screen panel video lines image",
      "With permission, capture an area free of personal data and view it on another working display. Compare it with the monitor’s own menu.",
      "If the line appears on the menu without a signal, investigate the monitor. If it follows the screenshot, check the app and rendering."],
    restaurar:["Test the restore","files backup copy restore data",
      "Restore a recent file, an old file and a large file to a separate folder. Open them with the app the owner will use.",
      "If they only work from the original drive, check for shortcuts and cloud-only files before formatting."],
    arranque:["A USB drive that boots on only one PC","install Windows boot UEFI",
      "Check that the USB reaches Setup on another compatible PC. Exit without touching partitions. On the affected PC, use a direct port without a hub.",
      "If both fail, check the image and media before changing the client’s firmware."],
    sonido:["The monitor took over the audio","no sound HDMI dock",
      "Compare the output device with and without the dock. If the Windows tone works but a call stays silent, check the output inside the app.",
      "Reconnect the dock and repeat the call. Some apps remember their own output device."]
  };
  const utilidades=original.utilidades.map(u=>{
    const {slug,...datos}=pruebas[u.id];
    return {...u,...datos,ruta:"/en-"+slug+".html"};
  });
  const trucos=original.trucos.map(t=>{
    const [title,tags,desc,lectura]=consejos[t.id];
    return {...t,title,tags,desc,lectura};
  });
  return {...original,utilidades,trucos,metricas:[["Ping","ms"],["Jitter","ms"],["Loss","%"]],
    calcular:(id,a,b,unit)=>original.calcular(id,a,b,unit,true),
    compararRed:valores=>original.compararRed(valores,true)};
}
if (typeof module!=="undefined") module.exports=tallerEn;
