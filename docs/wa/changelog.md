---
layout: doc
outline: deep
title: 'MAS Changelog'
description: 'Recent changes to Microsoft Activation Scripts.'
editLink: true
sidebarTitle: 'MAS Changelog'
sidebarGroup: downloads
sidebarOrder: 12
---

# MAS Changelog

This page highlights recent releases. For the complete and current history, see the [upstream changelog](https://massgrave.dev/changelog) or the [MAS source repository](https://github.com/massgravel/Microsoft-Activation-Scripts).

## 3.14

- **TSforge:** Fixed detection of Windows ESU years 4–6.
- **Ohook:** Fixed a script crash.

## 3.13

- If Windows 10 ESU was activated with an earlier MAS release, reactivate it with this version.
- **TSforge:** Added Windows 10 Enterprise LTSC 2021 ESU support, removed Year 6 ESU update activation, and automatically removes Year 4–6 licenses that interfere with update detection.
- **Ohook:** Updated the Smart App Control warning.
- **All:** Added guidance for activating Office on a Remote Desktop host.

## 3.12

- **TSforge:** Windows-only activation now defaults to KMS4k, which persists through hardware changes and works offline.
- **HWID:** Updated the Installation ID used by the method.
- **All:** Improved error handling and removed support for user-provided DLLs.

## Earlier releases

- **3.11:** Added Server 2012 Year 4/5 ESU and Windows 10 LTSB 2016 ESU support.
- **3.10:** Added Server 2016 ESU support and improved troubleshooting guidance.
- **3.9:** Fixed IoT Enterprise ESU activation and adjusted Online KMS edition handling.
- **3.8:** Retired KMS38 after it stopped working on current Windows builds; see the [legacy KMS38 notes](./kms38).
