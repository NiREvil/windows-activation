---
layout: doc
outline: deep
title: 'Windows LTSC Download'
description: 'All download links lead to genuine files only'
date: 2025-04-19
editLink: true
sidebarHide: true
---

# Windows LTSC Download

::: info All download links lead to **`genuine files`**

- [**FAQ**](./genuine-installation-media#faq)

- [**How to ensure that these files are genuine?**][genuine]

Microsoft provides Evaluation ISO public [links](https://www.microsoft.com/en-us/evalcenter) for Windows LTSC releases, but as the name states, those ISOs are for evaluation purposes and can not be activated for more than 90 days. Below listed ISOs are full version that can be activated.

:::

<br/> 

## What is LTSC, and is it the right choice for you?

::: info **INFO**

::: details Click here

If you're uncertain, avoid LTSC and choose the general availability channel and its editions (Home, Pro, Enterprise, etc).

<hr/><br/> 

### Microsoft releases Windows 10 and 11 through two servicing channels.


1. **GAC** — General Availability Channel  

- It is intended for both general and enterprise customers.
- Edition examples include options such as Home, Pro, and Enterprise.
- Maximum support on the same build is usually [2 years][2] for consumers and [3 years][3] for the enterprise. After that, you need to install feature updates.

- This is the main servicing channel and other software and games usually follow this channel's life cycle to provide support.


2. **LTSC** — Long-Term Servicing Channel

- It is designed for devices where functionality and features must remain constant over time, such as medical systems, industrial controllers, and air traffic control devices.
- Examples of editions include: Enterprise LTSC and IoT Enterprise LTSC.
- Maximum support on the same build is usually [5 years][4] for LTSC and [10 years][5] for the IoT LTSC.
- This is not the main servicing channel and other software and games usually don't follow this channel's life cycle. For example, browsers and games might not provide support for 10 years on same build.
- It lacks most of the Store (UWP) apps.

<hr/><br/>

### Reasons to use LTSC

- You don't like annual Windows feature upgrades.
- You don't like preinstalled Store (UWP) apps as well.
- You want longer update support for Windows 10.

### Reasons to avoid using LTSC

- As stated above, many games and software might not support LTSC once that same build has reached the end of life in GAC.
- Games might not work out of the box and you will manually need to install store and Xbox apps.
- New hardware might not be fully supported by a 2-3 year-old LTSC build (A new version of LTSC is released every 3 years).
- You might miss new features added in GAC that aren't available in LTSC.

### Common misconceptions

- LTSC is fast.  
  It's not fast, although there might be a bit more RAM available because of no store apps running in the background, and you can achieve the same result in GAC channel editions by [turning off][6] background apps and startup apps.
- It's more privacy-oriented.  
  No, [telemetry options][7] are the same as GAC Enterprise.

:::

## Microsoft store app installation on LTSC

::: details Click here for info

Applicable on Windows 11 LTSC 2024 and Windows 10 LTSC 2021

### Microsoft Store

LTSC editions do not come with store apps pre-installed. To install them, follow the steps below.

- Make sure the Internet is connected.
- Open Powershell as admin and enter,  

```shell
wsreset -i
```
  
- Wait for a notification to appear that the store app is installed, it may take a few minutes.

On Windows 10 2021 LTSC, you might encounter an error indicating that cliprenew.exe cannot be found. This error can be safely ignored.

### App Installer

This app is very useful; it includes WinGet, enabling easy installation of .appx packages. After installing the Store app, install the App installer from this URL:   
[apps.microsoft.com/detail/9nb][8]

### It didn't work. What should I do next?

You can install them using the package provided by abbodi1406:  
https://github.com/stdin82/htfx/releases/tag/v0.0.24

:::

## Differences between IoT and Non-IoT Windows Enterprise LTSC

::: details Click here for info

:::tabs

== Windows 11 LTSC 2024

**Windows 11 LTSC 2024**

| Features                               | Enterprise LTSC | IoT Enterprise LTSC / IoT Enterprise Subscription LTSC                                                                                                                                                                                    |
|:---------------------------------------|:----------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **TPM / Secure boot / UEFI / 4GB RAM** | All required    | [Not Required](https://learn.microsoft.com/en-us/windows/iot/iot-enterprise/Hardware/System_Requirements?tabs=Windows11LTSC#optional-minimum-requirements) 🎉 <br /> Also not required by [IoT Enterprise 24H2 (Non-LTSC)](./windows_11_links) |
| **Automatic Device Encryption**        | Enabled         | Disabled                                                                                                                                                                                                                                  |
| **Update Support**                     | 5 Years         | 10 Years                                                                                                                                                                                                                                  |
| **Reserved Storage Feature**           | Enabled         | Disabled                                                                                                                                                                                                                                  |
| **Digital License (HWID)**             | Not supported   | Supported                                                                                                                                                                                                                                 |
| **2 Simultaneous RDP Sessions**        | No              | Yes                                                                                                                                                                                                                                       |


- IoT Enterprise LTSC is a winner.
- The only difference between IoT Enterprise LTSC and IoT Enterprise Subscription LTSC is that the subscription edition supports a subscription license.
- You can change the editions to each other (IoT and Non-IoT Windows Enterprise LTSC) only by inserting the corresponding edition key on the activation page in the Windows settings.

|                          |                |                               |
|--------------------------|----------------|-------------------------------|
| IoT Enterprise LTSC 2024 | IoTEnterpriseS | KBN8V-HFGQ4-MGXVD-347P6-PDQGT |
| Enterprise LTSC 2024     | EnterpriseS    | M7XTQ-FN8P6-TTKYV-9D4CC-J462D |


== Windows 10 LTSC 2021

**Windows 10 LTSC 2021**


| Features                     | Enterprise LTSC                                                                                       | IoT Enterprise LTSC                                                                                        |
|:-----------------------------|:------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------|
| **Update Support**           | [5 Years (till 2027)](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-ltsc-2021) | [10 Years (till 2032)](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-iot-enterprise-ltsc-2021) |
| **Reserved Storage Feature** | Enabled                                                                                               | Disabled                                                                                                   |
| **Digital License (HWID)**   | Not supported                                                                                         | Supported                                                                                                  |
| **KMS License**              | Supported                                                                                             | Support added after the update 19044.2788                                                                  |
| **$OEM$ Folder Support**     | Yes                                                                                                   | No [(More Info)](./oem-folder)                                                                            |


- IoT Enterprise LTSC is a winner.
- You can change the editions to each other (IoT and Non-IoT Windows Enterprise LTSC) only by inserting the corresponding edition key on the activation page in the Windows settings.

|                          |                |                               |
|--------------------------|----------------|-------------------------------|
| IoT Enterprise LTSC 2021 | IoTEnterpriseS | QPM6N-7J2WJ-P88HH-P3YRH-YY74H |
| Enterprise LTSC 2021     | EnterpriseS    | M7XTQ-FN8P6-TTKYV-9D4CC-J462D |

== Old Versions

**Old Versions**

There are ISOs available for IoT Enterprise LTSC/LTSB 2019, 2016, and 2015, but they only have the Non-IoT LTSC OEM key (generic, not-activated) preinstalled. 

The installed key is the only difference. There is no real, different IoT edition available for these versions.

::: 

## How to upgrade from non-LTSC to LTSC edition while keeping files and apps?

::: details Click here for info

You might want to check [**Windows 10 EOL guide**](./windows10_eol)

::: 

## How to clean install Windows 11 IoT Enterprise LTSC 2024 in Non-English language?

::: details Click here for info

IoT LTSC edition ISOs are available in English language only. However, you can follow the below steps to clean install it.

- Download the non-IoT LTSC 2024 ISO in the desired language from the section below.
- Follow [**PID.txt method**](./clean_install_windows#windows-11-on-unsupported-hardware) to install IoT version from scratch

Alternatively, You can install Non-IoT LTSC in another language and later install IoT LTSC 2024 key

```shell
KBN8V-HFGQ4-MGXVD-347P6-PDQGT
```

in activation page in Windows settings to change the edition.

::: 

## How to clean install Windows 10 IoT Enterprise LTSC 2021 in Non-English language?

::: details Click here for info

IoT LTSC edition ISOs are available in English language only.

When installing Windows 11 IoT Enterprise LTSC 2024 from scratch, one advantage is its relaxed hardware requirements. However, there isn't much benefit to doing the same with the 2021 IoT version, since you can easily change the Windows edition later. Additionally, the PID.txt method for installing the virtual edition from scratch is only applicable to Windows 11 24H2 and later versions. While there are other methods to install from scratch, they are more complex, and the results do not justify the effort.

### Our recommendation is as follows:

- Download the non-IoT LTSC 2021 ISO in the desired language from the section below.
- Install Windows using this [**clean installation guide**](./clean_install_windows).
- After installing Windows, to change the edition, enter the IoT LTSC 2021 key on the activation page in the Windows settings:

```powershell
QPM6N-7J2WJ-P88HH-P3YRH-YY74H
```

::: 

<hr/><br/> 

## Current Download Catalog

The original project maintains the current, verified download catalog and refreshes release links there. Use its page for the latest versions, languages, and architectures:

- [Open the official Windows LTSC download catalog](https://massgrave.dev/windows_ltsc_links)

For guidance on verifying downloaded files, see the [genuine installation media guide](./genuine-installation-media).
