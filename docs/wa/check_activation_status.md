---
layout: doc
outline: deep
title: 'Check Windows and Office Activation Status'
description: 'Use the Check Activation Status project to inspect Windows and Office licensing information.'
editLink: true
sidebarTitle: 'Check Activation Status'
sidebarGroup: downloads
sidebarOrder: 10
---

# Check Activation Status

The [Check Activation Status (CAS)](https://github.com/gravesoft/CAS) project reports licensing and activation details for Windows and Office, including information that is not shown by the standard Windows activation page.

## Supported products

- Windows Vista and later, and Windows Server 2008 and later
- Office 2010 and later (MSI or Click-to-Run)
- Office UWP applications on Windows 10 and 11
- Windows and Office volume-license hosts (CSVLK)

## Download and run

1. Open the [CAS source repository](https://github.com/gravesoft/CAS).
2. Download its ZIP archive and extract it to a folder.
3. Run `cmd_launcher.cmd` from the extracted folder.

Review the source and verify that the download came from the project repository before running it. CAS is a diagnostic tool; it does not grant a license or activate a product.

## Useful options

| Option | Information shown |
| --- | --- |
| `-IID` | Offline Installation ID, when available |
| `-Dlv` | Installation ID, rearm count, trusted time, and product ID, when available |
| `-All` | Status for all product IDs, including those without an installed key |
| `-Pass` | Skip the final prompt or buffer-clearing step |

CAS can also report license expiration, add-on licenses such as ESU, Active Directory-based activation, Automatic VM Activation, and Office vNext licenses. Token-based volume licensing status is not supported.
