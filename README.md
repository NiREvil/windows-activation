# Instant Windows 10 & 11 & Office Activation: 40-Second Solution. 

[![Readme](https://img.shields.io/badge/README_IN-فارسی-blue?logo=readme)](README-FA.md)  
[![Readme](https://img.shields.io/badge/README_IN-ENGLISH-blue?logo=readme)](README.md)

> This repository contains reliable, open-source methods — like HWID, KMS, TSforge, and more to activate your Windows and Office safely and permanently in under 40–seconds. Includes troubleshooting tips and detailed comparisons.

# Method 1. Permanent Activation with HWID (recommend)

<br/>

## Step 1. Open PowerShell as Administrator

1. Click on windows `Start` button or `Search` icon in the taskbar
3. Type `powershell`
3. Select `Run as administrator`

<p align="center">
  <img src="https://github.com/user-attachments/assets/9b27cd4b-21d8-4970-98bb-3c97010e09bf" alt="open-powershell-as-admin" width="840px" />

<br/>
  
> We have many ways to run powershell in windowss 10 & 11 [^1] [^2]

<br/>

## Step 2. Run the Activation Script

Copy the following command, paste it (via Right-click) into the PowerShell window and press Enter key.

**For windows 8 – 10 – 11:**

```powershell
irm https://get.activated.win | iex
```

**For Windows 7 and later:**

```powershell
iex ((New-Object Net.WebClient).DownloadString('https://get.activated.win'))
```

**Script not launching?**

If the above is blocked (by ISP/DNS), try this (needs updated Windows 10 or 11):  

```powershell
iex (curl.exe -s --doh-url https://1.1.1.1/dns-query https://get.activated.win | Out-String)
```

<br/> 

<p align="center">
  <img src="https://github.com/user-attachments/assets/6b72787e-f5ad-47a2-ab2b-ae93de9f70bc" alt="Paste command in PowerShell" width="840px" />
</p>

<br/>

_To activate additional products such as Office for macOS, Visual Studio, RDS CALs, and Windows XP, check [here][1]._

<br/>

## Step 3. Choose the HWID Option

A menu will appear in a new window. Press **`1`** number on your keyboard to select HWID Activation and wait a few moments for the process to complete.

<p align="center">
  <img src="https://github.com/user-attachments/assets/8b119e05-d506-4c42-91cb-ac58c9a2f189" alt="Select HWID Activation" width="840px" />
</p>

<br>

## Congratulations 🎉  

Your Windows is now permanently activated with a digital license.

> [!TIP]
> 
> - To check the activation status of "Windows 10" Navigate to:  
> Settings > Update & Security > Activation [^3]
> 
> 
> - To check the activation status of "Windows 11" Navigate to:  
> Settings > System > Activation [^4]
>
> <br/>

<br><br/>

# Method 2. Official KMS Activation Guide — 180 Days, Renewable

<br>

## Step 1. Open Command Prompt as Administrator

### Option A: Using Search Bar (Recommend)

1. Click the "Start" button or "Search" icon in the taskbar
2. Type `cmd` or `Command Prompt`
3. Select "Run as administrator"

<p align="center">
  <img src="https://github.com/user-attachments/assets/4465a2d3-6c93-4ee1-bb63-94ab7b8e06ac" alt="run-cmd-as-dmin" width="880px" />
</p>  

> another ways to run cmd [^5].

<br/>

## Step 2. Install a Generic KMS Client Key

In the Command Prompt window, run the following command.  
You must replace `Your-License-Key` with the key from the table below that matches your Windows edition.

```powershell
slmgr /ipk yourlicensekey
```

**Find Windows Editions**
Using keyboard shortcuts (recommend)

1. Open the Run dialog box: Press `Win (⊞) + Pause/Break` keys Simultaneously
2. This will open the "About" section in "Settings" directly. and you will see the Edition of your Windows under "Windows specifications"

<p align="center">
  <img src="https://github.com/user-attachments/assets/647ef16b-9208-4ff3-a94b-825ffa99721f" alt="about-system" width="840px" />
</p><br/>

> check another ways o find your windowa edition. [If you need][3]

<br/> 

Please select one of the "license keys" from the list that "matches your version of Windows" and replace it (via Right-click) with the phrase `Your-License-Key` in the command.

> [!NOTE]
> 
> Please select one of the **License Keys** from the list that **matches your version of Windows** and replace it (via Right-click) with the phrase **`Your-License-Key`** in the command.
> 
> [How to check version of Windows][3].

### The following is the list of LICENSE KEYS  

|      **Key**       | **Version** |
|:------------------:|:-----------:|
| TX9XD-98N7V-6WMQ6-BX7FG-H8Q99 |      Home |
| 3KHY7-WNT83-DGQKR-F7HPR-844BM |     Home N |
| 7HNRX-D7KGG-3K4RQ-4WPJ4-YTDFH |  Home sl [^6] |
| PVMJN-6DFY6–9CCP6–7BKTT-D3WVR |  Home cs [^7] |
| W269N-WFGWX-YVC9B-4J6C9-T83GX |  Professional |
| MH37W-N47XK-V7XM9-C7227-GCQG9 | Professional N |
| NW6C2-QMPVW-D7KKK-3GKT6-VCFB2 |   Education |
| 2WH4N-8QGBV-H22JP-CT43Q-MDWWJ |  Education N |
| NPPR9-FWDCX-D2C8J-H872K-2YT43 |   Enterprise |
| DPH2V-TTNVB-4X9Q3-TJR4H-KHJW4 |  Enterprise N |

<p align="center">
  <img src="https://github.com/user-attachments/assets/d5d93702-7865-4552-85d0-6916b1331bc0" alt="Install-KMS-Key" width="840px" />
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/50c23cad-7690-49fb-bf1c-d1c7cc66f0fe" alt="install-KMS-keyy" width="840px" />
</p><br/>

## Step 3. Set KMS machine address.

Next, point your system to a public KMS server. Run this command:

```powershell
slmgr /skms kms8.msguides.com
```

<p align="center">
  <img src="https://github.com/user-attachments/assets/edd0835f-c314-4ef8-a87d-a33e29f3f7c0" alt="set-kms-server" width="880px" />
</p>

<br/>

## Step 4. Activate Windows

Finally, trigger the activation by running command:

```powershell
slmgr /ato
```

<p align="center">
  <img src="https://github.com/user-attachments/assets/95e014e5-8946-4036-84ca-77ebb6122b1b" alt="active-windows" width="880px" />
</p>

<br/>

## Step 5. Check Activation Status

To check the activation status of Windows 10 & 11 [^3] [^4].

<p align="center">
  <img src="https://github.com/user-attachments/assets/da52f1bb-79c9-45db-bade-a0f56cd0a739" alt="activated" width="880px" />
</p>

![rainbow](https://github.com/NiREvil/vless/assets/126243832/1aca7f5d-6495-44b7-aced-072bae52f256)

<hr/><br/>

> [!CAUTION]
>
> **Troubleshoot**
>
> **Error 0xC004F074:** This usually means your internet connection is unstable or the server is busy. Ensure you are online and try the:  
>
> ```
> slmgr /ato
> ```
> 
> command again.
> 
> <br/>
>
> **Method Not Working?**
>
> If you're still having trouble, try the **HWID method** from the [Main guide](#step-2) Or [Online KMS][4].

<br/>

**Be curious 🤍**

[![Telegram](https://img.shields.io/badge/TELEGRAM-blue.svg?logo=telegram)](https://t.me/F_NiREvil) [![Twitter](https://img.shields.io/badge/TWITTER-blue.svg?logo=x)](https://twitter.com/NiREvil_)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/25423296/163456776-7f95b81a-f1ed-45f7-b7ab-8fa810d529fa.png">
  <source media="(prefers-color-scheme: light)" srcset="https://user-images.githubusercontent.com/25423296/163456779-a8556205-d0a5-45e2-ac17-42d089e3c3f8.png">
  <img alt="Shows an illustrated sun in light mode and a moon with stars in dark mode." src="https://user-images.githubusercontent.com/25423296/163456779-a8556205-d0a5-45e2-ac17-42d089e3c3f8.png">
</picture>

<br>

[^1]: [Easiest way to run powershell](https://nirevil.github.io/windows-activation/wa/#step-1-open-powershell-as-administrator) 

[^2]: [10 Ways to run PowerShell in windows](https://www.google.com/amp/s/www.minitool.com/news/open-windows-11-powershell.html%3famp)

[^3]: To check the activation status of Windows 10, navigate to <br/> Settings → Update & Security → Activation. <br/> You will see your activation status listed there. If Windows is activated, you should see "Activated" with a green checkmark.

[^4]: To check the activation status of Windows 11, Navigate to <br/> Settings → System → Activation. <br/> The activation status will be displayed, showing whether Windows is activated, along with details about the activation method and any linked Microsoft account.

[^5]: [Easiest way to run CMD][2]

[^6]: Home Single language version.

[^7]: Home Country Specific version.


[1]: https://nirevil.github.io/windows-activation/wa/unsupported_products_activation
[2]: https://nirevil.github.io/windows-activation/wa/kms#step-1-open-command-prompt-as-administrator
[3]: https://nirevil.github.io/windows-activation/wa/kms#option-b-using-system-settings
[4]: https://nirevil.github.io/windows-activation/wa/#step2
