// Los textos siguen el orden de las respuestas y los pasos de guias.js.
// Se conservan las derivaciones, los puntos de parada y las herramientas de cada paso.
function guiasEn(originales) {
  const textos={
    "no-arranca":{
      slug:"windows-wont-boot",title:"Windows won’t boot",
      tags:"pc computer windows 10 11 wont won't doesn't can't does not start boot startup repair stuck logo automatic repair loop restarting",
      caso:"I see the logo and “Preparing Automatic Repair”, then the PC restarts. Do I have to format the drive?",
      explicacion:"The logo confirms you have video. You still need to check that the PC can find the drive and load Windows. Note exactly when it restarts. If the drive disappears from firmware between attempts, Startup Repair could write to a failing drive.",
      criterio:"If the drive stays visible and you have a backup, try one fix at a time. Safe Mode loads fewer drivers and startup programs. If it works, check the latest change before reinstalling.",
      cierre:"Boot twice without the USB drive, sign in and open the user’s files. If the PC still needs external media, the boot problem remains.",
      question:"How far does startup get?",
      choices:[
        ["No lights or fans","Check for a power problem before preparing a bootable USB."],
        ["Lights but no logo","Check the video signal and power-on diagnostics before repairing Windows."],
        ["The logo appears and the PC restarts","With the PC off, remove bootable USB drives. Check that the disk is detected consistently. Once backed up, try the repair in step 3."],
        ["The drive disappears or clicks","Stop powering up the PC and attempting repairs. Refer important data to a recovery specialist."]
      ],
      steps:[
        ["Check for the logo","Record the exact message and the last change. Power off and remove external boot media. If the PC starts, review the boot order without modifying the disk."],
        ["Protect the data","Confirm the backup and make sure the owner has the BitLocker key if needed. Stop testing if the drive makes noise or disappears."],
        ["Try Startup Repair","In Windows Recovery, choose Troubleshoot → Advanced options → Startup Repair. If recovery fails to load, prepare a USB drive on another PC."],
        ["Check the last change","If repair failed, record the message. Try Advanced options → Startup Settings → Restart → Safe Mode. If Windows starts, check the latest driver or update. Verify two normal boots without USB. If the loop persists, preserve the data before reinstalling."]
      ]
    },
    "sin-energia":{
      slug:"pc-wont-turn-on",title:"PC won’t turn on or shows no power",
      tags:"pc computer laptop notebook dead no power lights fans won't turn on wont power up not turning on charger does not start",
      caso:"I plug in my laptop and the screen stays black. How do I tell a charger problem from a display fault?",
      explicacion:"Start with what you can observe from the outside. A charging light shows that power reaches part of the circuit. A spinning fan alone cannot confirm that the PC completes startup. Record lights, sounds, beeps and the logo separately.",
      criterio:"A plug can fit even when the supply is incompatible. Check the model specifications. Use only a known-good compatible power supply and stop if you see damage.",
      cierre:"Start from a full shutdown. Reconnect the usual accessories one at a time and watch for the fault to return.",
      question:"What signs do you see?",
      choices:[
        ["Liquid, a burning smell or a bulging battery","Stop using and charging the device. Avoid pressing on the case or opening the power supply. Refer it to trained personnel."],
        ["Nothing, even the charging LED is off","If there is no sign of damage, try a known-good outlet and a manufacturer-approved compatible supply. If nothing changes, arrange an electrical inspection."],
        ["Lights or beeps","Record the pattern and check it in the model manual. If there is activity without a picture, continue with display diagnostics."]
      ],
      steps:[
        ["Inspect the exterior","If you see liquid or a deformed battery, or smell burning, leave the device powered off. Refer it for inspection."],
        ["Check power and display separately","With the device unplugged, inspect external cables and connectors. Follow the model manual to check power without opening the supply. Dell’s guides apply to Dell devices."],
        ["Record the signs","Note the lights, beeps and whether the logo appears. If there is activity but no picture, check the model’s startup diagnostics and video output."]
      ]
    },
    "pc-lenta":{
      slug:"slow-pc",title:"PC running slowly",
      tags:"slow pc computer laptop running very slow sluggish freezing freezes hangs disk 100 usage high memory ram windows 10 11",
      caso:"The browser takes minutes to open and disk usage hits 100%. Should I replace the drive or add RAM?",
      explicacion:"Disk active time shows how long the drive stays busy. Many small reads can keep it busy at just a few MB/s. Check response time alongside the process name to distinguish a background task from a general slowdown.",
      criterio:"If the drive is healthy, try opening the app again when updates or syncing finish. If closing a memory-heavy app helps, investigate RAM usage. Changing the test conditions can make a faster second launch look like a repair.",
      cierre:"Compare cold starts with the same user and app. Record the change and which process stopped saturating the PC.",
      question:"What happens during the slowdown?",
      choices:[
        ["Mechanical noise or drive disconnects","Stop measuring and avoid restarting. Consult a data recovery professional before attempting a copy."],
        ["100% disk activity with low throughput","Check the process and response time in Resource Monitor. If the drive is stable, compare the same launch after syncing or updates finish."],
        ["Memory nearly full","With permission, save changes and close a demanding app. Repeat the task. If it improves, check memory use by process before recommending more RAM."],
        ["It gets worse as the PC warms up","Compare clock speeds and load during normal use. Stop the test if the PC shuts down."]
      ],
      steps:[
        ["Check for a failing drive","Review SMART and temperature before putting the drive under load. Prioritize a backup if there are warnings."],
        ["Measure the delay","Open Task Manager with Ctrl + Shift + Esc. Sort by CPU, memory and disk. Record the busiest process and time the first launch. Compare it with a second launch."],
        ["Review storage and startup","Locate large files and startup programs. Ask before deleting data or disabling services."],
        ["Repeat the same test","Restart and time the app that prompted the visit. Check temperatures if the slowdown increases with use."]
      ]
    },
    instalar:{
      slug:"install-windows-from-usb",title:"Install Windows from USB",
      tags:"install windows 10 11 won’t install reinstall installing bootable usb flash drive setup loops format clean installation",
      caso:"The USB boots, but Setup starts over after copying files. Should I start again?",
      explicacion:"The PC may select the USB drive again on its first restart. Check the boot menu for the internal drive’s boot manager. Recreating partitions now can erase an installation already in progress.",
      criterio:"For a fresh install, also prepare the network driver and any storage driver the model needs. Match the edition to the owner’s license. Use evaluation ISOs for lab testing.",
      cierre:"Confirm that the PC starts without the USB. Review activation, any devices missing drivers and restored files with the user.",
      question:"Where does installation stall?",
      choices:[
        ["Missing backup or recovery key","Leave partitions untouched. Restore access with the owner and verify the backup."],
        ["The USB drive is missing","Try a direct USB port and the model’s one-time boot menu. Test the media on another compatible PC before changing UEFI settings."],
        ["Setup opens but the drive is missing","Exit without erasing anything. Compare drive detection in firmware and Setup."],
        ["Setup starts over","After the first file copy and restart, choose the internal drive’s boot manager. Avoid repeating the partitioning step."]
      ],
      steps:[
        ["Identify the edition","Confirm the license, architecture, data backup and availability of the recovery key."],
        ["Prepare the USB drive","Get the official image. Confirm the USB can be erased before writing it. Prepare the model’s network driver."],
        ["Boot from USB","Check the target drive’s model and capacity. If it is missing, look up the manufacturer’s storage driver."],
        ["Test the PC","Verify updates, activation, networking, audio and any unrecognized devices. Restore the files and open a sample."]
      ]
    },
    datos:{
      slug:"recover-deleted-files-raw-drive",title:"Recover deleted files or data from a RAW drive",
      tags:"recover recovery lost deleted photos files usb flash drive hard drive disk raw sd card asks format formatting needs formatted data partition missing",
      caso:"My memory card has photos on it and prompts me to format it. Should I use TestDisk or PhotoRec? Will I keep the names?",
      explicacion:"Cancel the format prompt. If this is the only copy of irreplaceable files or the device disconnects, stop and consult a recovery lab. A check that writes to the drive could alter the information needed to recover the directory.",
      criterio:"On a working image, TestDisk can inspect the structure and sometimes list and copy files with their names. If the directory is unreadable, PhotoRec looks for content patterns. A photo may come back as a numbered file without its original folder.",
      cierre:"Save results to separate media. Open a sample of each format and check photos from different dates. The total may include duplicates and fragments.",
      question:"How did the loss appear?",
      choices:[
        ["Clicks, disconnects or the only copy of irreplaceable data","Stop. Avoid repairs, scans and write tests. Discuss a lab assessment with the owner."],
        ["Accidental deletion on a stable drive","Check cloud trash and earlier backups from another PC. SSD TRIM may prevent recovery. Avoid promising results."],
        ["Prompt to initialize or format","Cancel the prompt. Keep the original untouched and inspect an image on another disk. For missing partitions, start with TestDisk on the copy."]
      ],
      steps:[
        ["Stop writes","Avoid installing software or saving results on the affected drive. Refer recovery to a specialist if there are mechanical noises or disconnects."],
        ["Identify what was lost","Agree on the priority files. Prepare another disk with space for an image and recovered files. Work from the copy."],
        ["Choose a tool for the damage","Inspect lost partitions with TestDisk. Use PhotoRec for content without a directory. Leave the original drive unchanged."],
        ["Verify before handover","Open several file types with the client, check what is missing and agree on a backup."]
      ]
    },
    azul:{
      slug:"blue-screen-restarts",title:"Blue screen or unexpected restarts",
      tags:"pc computer laptop keeps restarting reboots randomly blue screen of death bsod crashes crashing gaming playing games stop code windows 10 11",
      caso:"My PC restarts while gaming and a blue screen names a driver. Is that enough to identify the cause?",
      explicacion:"The named component may simply have encountered corrupted data. Compare recent crashes. The same code recurring right after a driver update is a stronger clue than one screenshot.",
      criterio:"If codes change between restarts, check storage and memory stability first. For a memory error, consider the module, slot and configuration together before buying a replacement.",
      cierre:"Repeat the original activity for a comparable period. For an intermittent problem, record how long you observed the PC and what needs follow-up.",
      question:"What do the crashes have in common?",
      choices:[
        ["Same driver after an update","With a backup in place, try rolling back only that driver in Device Manager if available. Repeat the original task."],
        ["Different or random codes","Record the codes and prioritize storage, temperatures and memory. A module name alone cannot confirm the cause."],
        ["Shutdown without a blue screen","A shutdown without a dump may have another cause. Check power and temperature before applying load."]
      ],
      steps:[
        ["Record the stop code","Note when it happens and recent changes. Compare the latest dumps before attributing the fault to a driver."],
        ["Check sensors and storage","Check temperatures and drive health. If you see signs of failure, preserve the data before continuing."],
        ["Test RAM","With the PC stable and cool, test memory from USB and record errors."],
        ["Verify one fix at a time","Review the affected component’s driver and repeat the activity that triggered the restart."]
      ]
    },
    wifi:{
      slug:"wifi-no-internet",title:"Wi-Fi issues or no internet",
      tags:"wifi no internet access connection after reinstall keeps dropping drops disconnecting disconnects cuts out slow connected laptop network video calls freeze lag ping jitter packet loss ethernet router windows",
      caso:"Video calls keep dropping even though my speed test looks good. How can I tell whether the problem is Wi-Fi or my provider?",
      explicacion:"A call needs packets to arrive on time. Even with high download speeds, audio can break up when the delay varies a lot between samples. This variation is called jitter. Check the percentage of lost packets too.",
      criterio:"Use the same PC and server. Test over Ethernet, then Wi-Fi near the router, then at the desk. If only the desk is worse, check coverage. If Ethernet also suffers during uploads, compare latency with and without that load.",
      cierre:"Repeat a call in the usual location. If the problem persists on multiple wired devices, record times, results and the test server for the provider.",
      question:"What does the active adapter show?",
      choices:[
        ["The adapter is missing","Check airplane mode and Device Manager. If there is an error, record its code and hardware ID and look up the model’s driver."],
        ["IPv4 169.254.x.x with no gateway","On a DHCP network this suggests a missing lease. Reconnect and compare with another device. If all are affected, check the DHCP service with the administrator."],
        ["IP and gateway present, but websites won’t load","Compare router reachability with name resolution for a known domain. If it resolves, check the sign-in portal, time and browser before changing DNS."],
        ["It only fails far from the router","Repeat a local transfer near the router and at the usual desk. If performance only drops at the desk, investigate coverage and interference."]
      ],
      steps:[
        ["Determine the scope","Try another device on the same network and connect the PC by Ethernet if possible. Check airplane mode and make sure the adapter is enabled."],
        ["Check the local network and DNS","In Windows, ipconfig /all shows the active adapter’s gateway. Run ping followed by that address and try nslookup example.com. If the router responds but the name fails to resolve, compare DNS with a working device. A blocked ping alone cannot prove an outage."],
        ["Identify the adapter","If a driver is missing, look up its hardware ID or download the vendor package from another PC."],
        ["Verify stability","Compare ping, jitter and packet loss over Ethernet and Wi-Fi against the same server. With permission, check latency under load on Cloudflare (up to 200 MB). Repeat the call at the usual desk. If several devices fail only when accessing the internet, record times and escalate."]
      ]
    },
    migrar:{
      slug:"clone-hdd-to-ssd",title:"Migrate from an HDD to an SSD",
      tags:"cloning clone cloned drive disk migration windows boot after hdd ssd won't wont boot without old drive connected transfer data",
      caso:"I cloned my HDD and Windows starts, but removing the old drive stops it from booting. What did I miss?",
      explicacion:"Windows can be on the SSD while firmware still uses the bootloader on the old disk. Copying the Windows partition can look like cloning the entire drive. Check the partitions on both disks and which one the PC uses at startup.",
      criterio:"Before cloning again, identify the original by model and keep it unchanged. For a smaller SSD, both the space used by files and the partition layout matter.",
      cierre:"Confirm that the SSD boots independently. Check files and usable space with the owner before authorizing erasure of the old drive.",
      question:"What is the source drive’s condition?",
      choices:[
        ["Read errors or disconnects","Stop normal cloning. Plan recovery according to the value of the files."],
        ["The destination is smaller","Compare the full partition layout with the cloning tool’s limits. If shrinking is unsupported, use a larger target or a clean installation with a restore."],
        ["The SSD only boots with the HDD connected","Keep the HDD intact. Check that you migrated the boot partition as well as Windows and that UEFI selects the SSD. Review the copy before trying again."]
      ],
      steps:[
        ["Verify compatibility","Identify the target interface, form factor and capacity. Check source drive health. A failing drive needs a different approach."],
        ["Secure a backup","Keep a separate copy of important files and confirm access to the key if the drive is encrypted."],
        ["Clone the drive","Verify source and destination by model and capacity. The destination will be overwritten. Include boot partitions."],
        ["Test the SSD","Disconnect and safeguard the original. Verify startup, files, activation and available space before completing the migration."]
      ]
    },
    malware:{
      slug:"virus-pop-ups",title:"Virus warnings or intrusive ads",
      tags:"virus malware ransomware popups pop ups browser ads annoying notifications adware infected computer antivirus windows",
      caso:"Virus warnings appear even when the browser is minimized. Are these notifications or an infection?",
      explicacion:"Check the source of the warning without opening it. If it shows a browser name and domain, review that site’s notification permissions. An accidental permission can cause repeated alerts even when antivirus finds no malicious files.",
      criterio:"Persistent detections, encrypted files or ransom demands change the priority. Isolate the computer and protect backups. In an organization, notify the incident lead before making changes.",
      cierre:"Sign back in and repeat the appropriate scan. A disappearing notification alone cannot establish that the computer is clean.",
      question:"What did the owner notice?",
      choices:[
        ["Encrypted files or a ransom note","Disconnect from the network, keep backups unplugged and notify the incident lead. Preserve evidence and stop cleanup."],
        ["Browser alerts from a website","Without opening the alerts, review notification permissions and extensions. With authorization, revoke the unknown site’s permission and check for recurrence."],
        ["Antivirus detection","Record the detection and location without sharing files. Follow the product’s quarantine process. If the issue returns, maintain isolation and escalate."]
      ],
      steps:[
        ["Limit the impact","Disconnect the suspect computer from the network. If you find unexpected encryption or files held for ransom, preserve evidence and escalate."],
        ["Prepare the scan","Get current tools from a clean device. Keep private documents off scanning services."],
        ["Review detections","Run the appropriate scan and review quarantine. Check browser extensions, ads and settings changes too."],
        ["Verify the result","Restart, repeat the scan and check for persistent symptoms. If accounts were exposed, have the owner secure them from another clean device."]
      ]
    },
    calor:{
      slug:"laptop-overheating",title:"Laptop overheating",
      tags:"pc computer laptop notebook too hot gets overheating overheats fan loud noise thermal throttling high temperature shuts down turns off randomly keeps shutting down",
      caso:"My laptop works well for a few minutes and then crawls. The fan is loud. Is it the thermal paste?",
      explicacion:"Compare load, clock speed and temperature during the same task. Clock speed naturally drops when the CPU has less work. Watch for a drop while demand stays steady and temperature rises.",
      criterio:"Check the power plan, charger and airflow before opening the laptop. Limits vary by model. Stop testing if it already shuts down or the battery is deformed.",
      cierre:"Use the same workload and power source. Compare performance and stability for as long as the fault used to take to appear.",
      question:"What happens before it heats up?",
      choices:[
        ["Swollen battery, unusual smell or repeated shutdowns","Stop using and charging the laptop. Skip stress tests and refer it for inspection."],
        ["High activity at idle","Identify the process. If an update is running, let it finish without adding load. Measure again at idle."],
        ["Only under normal load","Use a hard surface and keep vents clear. Compare temperature and clock speed during the same task. If there is no airflow, stop and check the cooling system."]
      ],
      steps:[
        ["Inspect the exterior","If the case is lifting or the battery looks deformed, stop using and charging the device."],
        ["Check sensors and processes","Compare idle and normal-use temperatures with manufacturer limits. Avoid stress tests if the PC already shuts down."],
        ["Check ventilation","With the laptop off and unplugged, consult the exact model manual to inspect the vents, heatsink and fan."],
        ["Repeat the measurement","Try the usual task and verify that shutdowns, noise and clock speed drops have stopped."]
      ]
    },
    ssd:{
      slug:"windows-setup-ssd-missing",title:"Windows Setup can’t find the SSD",
      tags:"windows 10 11 setup install installing installer installation ssd nvme m2 disk drive missing no drives found not detected detecting recognized showing up can't see find detect doesn't see vmd rst bios",
      caso:"Firmware lists the NVMe drive, but Windows Setup says there are no drives. Should I disable VMD?",
      explicacion:"Firmware may recognize a storage controller and list its drives. Setup needs its own driver to access them. When firmware shows the disk and Setup is empty, look for the model’s preinstallation driver package first.",
      criterio:"On some Intel systems the manufacturer calls it RST, VMD or F6. Setup needs the extracted files. A folder containing only the manufacturer’s executable may show no compatible drivers. Changing controller mode can prevent an existing system from booting.",
      cierre:"After loading the driver, check the drive model and capacity. If you see partitions the owner needs, exit without modifying them and verify the backup.",
      question:"Where does the drive appear?",
      choices:[
        ["Missing from firmware storage settings","Also check the RAID or VMD controller section. If neither lists it, check the manual for SATA or NVMe slot support. A Windows driver cannot fix physical incompatibility."],
        ["Visible in firmware but missing in Setup","Identify the controller and download the preinstallation package for the model. Extract it to another USB. In Load driver, select the folder with compatible INF files."],
        ["Visible with data to keep","Exit without formatting or deleting partitions. Confirm the backup and recovery key with the owner."]
      ],
      steps:[
        ["Check hardware detection","Look for the drive in firmware. If absent there too, check form factor and compatibility before looking for drivers."],
        ["Confirm the model","Find the manufacturer’s storage package. Some Intel systems need an RST or VMD driver during installation."],
        ["Return to Setup","Load the appropriate driver and verify the drive’s identity and capacity. Keep an existing installation’s controller mode unchanged unless you have a recovery plan."]
      ]
    },
    licencia:{
      slug:"windows-activation-error",title:"Windows won’t activate",
      tags:"windows 10 11 activation activate not activated won't license product key error hardware change motherboard reinstall",
      caso:"After reinstalling Windows, I get an activation prompt. Previously the client never had to enter a key.",
      explicacion:"Check the edition and error code under Activation. If the license covers Home and Pro is installed, entering the same key again cannot fix the mismatch. Record whether the motherboard was replaced.",
      criterio:"On personal PCs, the owner may need the linked account. On business devices, the organization determines the edition and activation method. Keep keys out of the work order.",
      cierre:"Check the status in Settings after restarting. For support, supply the error code and edition without credentials.",
      question:"What changed before the error?",
      choices:[
        ["A different edition was installed","Compare the installed edition with proof of purchase. If the license is for Home and Pro was installed, agree on correcting the edition before buying another key."],
        ["The motherboard was replaced","With the owner and the linked account, try the activation troubleshooter’s hardware change option. Transfer rights depend on the license."],
        ["The computer belongs to an organization","Record the edition and error code without copying the key. Ask the licensing administrator before changing settings."]
      ],
      steps:[
        ["Verify edition and account","Check Home or Pro and whether the license uses a digital entitlement or a key. Have the owner enter their details."],
        ["Look up the exact error","Check the code and connectivity. Follow the reactivation procedure if the motherboard changed."],
        ["Confirm activation","Check activation in Settings. If the error persists, contact the license issuer’s support with proof of purchase."]
      ]
    },
    impresora:{
      slug:"printer-offline",title:"Printer won’t print",
      tags:"printer offline not printing print won't wifi network queue stuck windows usb",
      caso:"After restarting the router, the printer shows as offline. I can still print from my phone.",
      explicacion:"The printer may have received a new address while Windows still sends jobs to the old one. For a standard TCP/IP port, compare the current IP on the network configuration sheet with the port assigned to the print queue.",
      criterio:"Run three separate tests. A page from the control panel checks the printer. A Windows test page adds the connection and driver. A document from the original app also checks formatting and printer selection.",
      cierre:"Have the user print the original document. If the IP changed, arrange a DHCP reservation with the network administrator to prevent a repeat.",
      question:"Which test fails?",
      choices:[
        ["The printer’s own test page fails","Check the displayed code, paper and supplies against the manual. Resolve the local fault before reinstalling the driver."],
        ["The panel works but Windows fails","On a network, compare the printer’s reported IP with the queue’s TCP/IP port. For USB, test a direct cable and port. Then send a test page."],
        ["Only one app fails","Print a simple document from another app. If it works, check the selected printer, paper size and page range in the original program."]
      ],
      steps:[
        ["Isolate the problem","Print a sheet from the printer itself. Check paper, warnings, connection and the selected printer in Windows. For USB, check whether the device appears when plugged in."],
        ["Inspect the queue","Look for stuck or paused jobs. Ask the user before canceling pending jobs."],
        ["Verify the driver","Check the model and OS, install the correct driver and print from the usual app. On a multifunction printer, test the scanner separately with a test sheet."]
      ]
    },
    pantalla:{
      slug:"pc-on-no-display",title:"PC turns on but has no display",
      tags:"pc computer laptop on turns powers up no display picture image video signal monitor black blank screen windows hdmi",
      caso:"My laptop powers on and displays over HDMI, but the built-in screen stays black. Does the panel need replacing?",
      explicacion:"Check for the manufacturer logo on the built-in screen before Windows loads. If visible, check projection settings, resolution and the driver. A working external display alone cannot distinguish a panel, cable or settings issue.",
      criterio:"For a line or spot, view a screenshot on another computer. If the mark follows the screenshot, check the app or rendering. If it appears on the monitor’s own menu, suspect the display.",
      cierre:"Test a cold boot and wake from sleep. When the picture returns, check solid colors and an external monitor too.",
      question:"When does the picture disappear?",
      choices:[
        ["The logo never appears","Try a known-good cable, input and monitor. If there is still no signal, record the model’s POST indicators before blaming the panel."],
        ["When Windows loads","Try Safe Mode from startup options. If the image returns, review the resolution and the driver installed just before the issue."],
        ["Only external video works","Check that projection is not set to external display only. If the panel also fails to show the logo, consult the model’s display diagnostics."]
      ],
      steps:[
        ["Check the monitor and computer separately","Verify power, selected input and cable. Try another display. On laptops, test an external output."],
        ["Identify when video fails","If you see the logo and then lose video, review Windows startup and recent driver changes."],
        ["Test the panel","If external video works, consult the model guide. Once the picture returns, test uniformity and pixels."]
      ]
    },
    bateria:{
      slug:"laptop-battery-stops-charging",title:"Short battery life or charging stops at 80%",
      tags:"laptop notebook battery won't not charging stuck stops charge past 80 plugged in drains fast quickly short life swollen",
      caso:"My laptop battery stays at 80% while plugged in. Has it already lost 20% of its capacity?",
      explicacion:"The displayed percentage measures the current charge level. Some manufacturers offer a charge limit for laptops that spend hours plugged in. Check this setting before quoting a new battery.",
      criterio:"In the Windows report, compare design capacity and full charge capacity for the same battery. For example, 38,000 mWh out of 50,000 mWh is 76% of design capacity. Actual runtime depends on brightness, CPU load and apps.",
      cierre:"If there are no signs of damage, measure charge loss during normal use at constant brightness. Record the observed runtime and charge limit setting.",
      question:"What is the main symptom?",
      choices:[
        ["Bulging or deformed case","Stop using and charging the device. Never press, puncture or try to flatten the battery. Refer it to trained personnel."],
        ["Charging stops at a fixed percentage","Check for a manufacturer charge limit. Compare results before quoting a replacement."],
        ["It charges but drains quickly","Compare full charge capacity with design capacity. If similar, compare app power consumption and brightness over the same interval."]
      ],
      steps:[
        ["Check for damage","If the case is deformed, stop using and charging the device. Avoid pressing on the battery."],
        ["Compare capacities","In Windows, run powercfg /batteryreport and open the path it returns. Under Installed batteries, record Design Capacity and Full Charge Capacity in mWh for the same battery. BatteryInfoView can also show these. Keep the full report private."],
        ["Confirm the replacement","Use the exact model and manufacturer part number to assess a replacement. Read the procedure before opening the device."]
      ]
    },
    audio:{
      slug:"no-sound",title:"No sound from the PC",
      tags:"no sound audio not working speakers headphones microphone bluetooth hdmi video call windows laptop left right",
      caso:"The Windows test sound works but I can’t hear anything on a video call. Should I reinstall the driver?",
      explicacion:"An app can remember a different output from the system default. This often happens after disconnecting a dock, Bluetooth headset or HDMI monitor. Check the volume mixer and speaker selection inside the call.",
      criterio:"If other people cannot hear the user, check the input and microphone permissions. The Windows output test only checks playback.",
      cierre:"Repeat the call in the same app. Disconnect and reconnect the accessory that triggered the change and verify that the output selection sticks.",
      question:"Where does the sound disappear?",
      choices:[
        ["Only in one call or app","Check the per-app mixer and the output selected inside the call. For microphone issues, also review input and permissions."],
        ["After connecting a monitor","Explicitly select the speakers in Windows output settings. Reconnect HDMI and repeat the test."],
        ["On every device","Try the system test sound with known-good headphones. If the built-in output is missing, check its status and the model’s driver."]
      ],
      steps:[
        ["Isolate the output","Check the default device, app volume and whether sound moved to HDMI or Bluetooth."],
        ["Compare another device","Try known-good headphones and check whether Windows detects the built-in device and drivers."],
        ["Verify in the original app","Restart and try the same call or content with the user. If audio returns but cuts out, check whether it coincides with system latency spikes."]
      ]
    },
    mac:{
      slug:"mac-wont-start",title:"Mac won’t start",
      tags:"apple macbook mac won't boot start macos recovery reinstall folder question mark stuck logo",
      caso:"A folder with a question mark appears when my Mac starts. Have I lost my files?",
      explicacion:"This symbol means the Mac cannot find a usable startup system. Check whether the wrong disk is selected, the system cannot start or the drive has become unavailable.",
      criterio:"Identify Intel or Apple silicon and follow the corresponding recovery procedure. Before reinstalling, check Disk Utility for the physical device. If it disappears intermittently and backups are missing, stop.",
      cierre:"Check startup without external drives, the owner’s login and access to sample files. Record any Apple Diagnostics reference code.",
      question:"What appears at startup?",
      choices:[
        ["No activity","Check the power supply for compatibility and inspect peripherals. If you see liquid or deformation, stop use and refer for service."],
        ["Folder with a question mark","In Recovery, set Disk Utility to show all devices and look for the internal drive. If it is missing or disappears and data still needs recovery, stop."],
        ["Stuck at the logo","Disconnect nonessential accessories and try Safe Mode for the processor. If it starts, check login items and recent software."]
      ],
      steps:[
        ["Identify the platform","Determine whether the Mac uses Intel or Apple silicon and check the matching startup options."],
        ["Run diagnostics","Disconnect unnecessary peripherals, run Apple Diagnostics and record the reference code."],
        ["Check Recovery","Verify the backup and the owner’s access before reinstalling. Avoid erasing the drive if files still need recovery."]
      ]
    }
  };
  return originales.map(g=>{
    const {slug,steps,choices,...texto}=textos[g.id];
    const vincular=(filas,base)=>filas.map((fila,i)=>[...fila,...base[i].slice(2)]);
    return {...g,...texto,ruta:"/en-"+slug+".html",steps:vincular(steps,g.steps),choices:vincular(choices,g.choices)};
  });
}
if (typeof module!=="undefined") module.exports=guiasEn;
