---
layout: doc
outline: deep
title: 'Windows 10 Download'
description: 'All download links lead to genuine files only'
date: 2025-05-19
editLink: true
sidebarHide: true
---

# Windows 10 Download

<br/>

::: info All download links lead to **`genuine files`**

- [**FAQ**](./genuine-installation-media#faq)

- [**Windows 10 Updates after —End Of Life—**](./windows10_eol)

- [**How to ensure that these files are genuine?**][genuine]

The Consumer ISO includes all editions, such as Home, Pro, and Education, but excludes the Enterprise edition. In contrast, the Business ISO includes all editions except for the Home versions.

:::

<br/>

## Current Download Catalog

The original project maintains the current, verified download catalog and refreshes release links there. Use its page for the latest versions, languages, and architectures:

- [Open the official Windows 10 download catalog](https://massgrave.dev/windows_10_links)

For guidance on verifying downloaded files, see the [genuine installation media guide](./genuine-installation-media).

## Note for IoT Enterprise 

::: danger **`(GAC) Not  LTSC`**

### When installing Windows IoT Enterprise (GAC):  
- If your system has an **OEM license** in the motherboard (Pro or higher),
- And the key used in Setup is **OEM**
- then Windows Setup will apply the OEM key from the motherboard during the final stage.

### What this means?  
- You can install **IoT Enterprise** with its features (including relaxed hardware requirements on Windows 11 24H2, etc.).
- After installation, the system will show Pro edition, not IoT Enterprise.
- This happens because IoT Enterprise (GAC) is distributed only with an OEM key.
- This behavior is normal and cannot be avoided.

### Fix  
After installation, switch the edition by running the following in command prompt as admin.

```shell
slmgr.vbs /ipk XQQYW-NFFMW-XJPBH-K8732-CKFFD
```

== Windows 10 ARM64 22H2

**Windows 10 ARM 22H2**

Check here for [**Windows arm links**](./windows_arm_links)

== Windows 10 Enterprise LTSC

**Windows 10 Enterprise LTSC**

Check here for [**Windows ltsc links**](./windows_ltsc_links)

== Other Versions

**Other Versions**

- [MVS Bot][2]
- [os.click/][3]
- [files.rg-adguard.net/version/][4]
- Download the [Microsoft ESD file][5]
- And [ESD>ISO Converter][6] by [abbodi][7],
  - Put the ESD file beside `decrypt.cmd` and run that script.
  - It will create the ISO file.
  - This process is same as how Official MCT tool creates Windows 10 and 11 ISOs.

:::

[1]: https://support.microsoft.com/topic/kb5028997-instructions-to-manually-resize-your-partition-to-install-the-winre-update-400faa27-9343-461c-ada9-24c8229763bf
[2]: https://discord.gg/FajfGaH3nD
[3]: https://os.click/
[4]: https://files.rg-adguard.net/version/f0bd8307-d897-ef77-dbd6-216fefbe94c5
[5]: https://worproject.com/esd
[6]: https://github.com/abbodi1406/WHD/raw/master/scripts/esd-decrypter-wimlib-65.7z
[7]: https://forums.mydigitallife.net/threads/abbodi1406s-batch-scripts-repo.74197/
[8]: https://www.microsoft.com/en-us/software-download
[MSDL]: https://massgrave.dev/msdl/#2618
[genuine]: https://nirevil.github.io/windows-activation/wa/genuine-installation-media#verify-authenticity-of-files
