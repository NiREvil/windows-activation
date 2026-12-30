---
layout: doc
outline: deep
title: 'Update a Windows ISO'
description: 'Add current cumulative updates to a Windows installation image.'
editLink: true
sidebarTitle: 'Update a Windows ISO'
sidebarGroup: downloads
sidebarOrder: 7
---

# Update a Windows ISO

Public Windows installation ISOs may predate the latest monthly updates. Windows Update can install the missing updates after setup, but an updated ISO is useful for repair installs, repeated deployments, and some in-place upgrades.

## When an updated ISO is needed

- Windows 10 installation media may need a WinRE-related update to avoid a known servicing issue on some MBR/BIOS systems.
- An in-place repair of Windows 11 LTSC 2024 may fail if the installed system is newer than the original ISO. Use a matching, monthly updated image.
- Frequently installing Windows can save time and bandwidth by starting with an updated image.

## Option 1: Use a current image

Use media provided through [Microsoft's Visual Studio subscriptions](https://my.visualstudio.com/Downloads), your organization's software portal, or the [installation-media guide](./genuine-installation-media). Match the installed edition, language, and architecture when performing a repair upgrade.

## Option 2: Integrate updates into an ISO

This process uses Microsoft's update packages and the third-party W10UI integration utility. Verify each download and use a base ISO you are authorized to modify.

### Requirements

- For Windows 10 images, run the process on Windows 8.1 or later.
- For Windows 11 images, use Windows 10 version 2004 or later, or Windows 11.
- Allow at least 40–50 GB of free disk space.
- Use a base ISO matching the target release, language, and architecture. Media created by the Media Creation Tool may not work with every integration workflow.

### Prepare update files

1. Download the matching base ISO from [Microsoft](https://www.microsoft.com/software-download/) or the [installation-media guide](./genuine-installation-media).
2. Download W10UI from its [project thread](https://forums.mydigitallife.net/posts/1216064/).
3. Use [UUP Dump](https://uupdump.net/) only to obtain the official Microsoft update packages for the same Windows release; do not use its ISO-generation option for this process. Select the latest entry labeled **Feature update** or the Windows release name, not an entry labeled **Cumulative Update**.
4. For Windows 10 and Server 2022, download the matching .NET update separately if it is not included in the package. Use the [Microsoft Update Catalog](https://www.catalog.update.microsoft.com/).
5. Extract the update package and run its download script. Keep the downloaded updates together in a working folder.

### Integrate updates

1. Mount the base ISO in Windows Explorer.
2. Extract W10UI and place `W10UI.cmd` and the downloaded update files in a working folder without spaces in its path.
3. Run `W10UI.cmd` as administrator.
4. Select the mounted ISO drive as the target and start integration using the tool's prompts.
5. Wait for completion. The updated image is written to the working folder.

Update packages and integration options change. Review the W10UI documentation and the [upstream detailed guide](https://massgrave.dev/update-windows-iso) before starting.
