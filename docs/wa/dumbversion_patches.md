---
layout: doc
outline: deep
title: 'DumbVersion Patches'
description: 'Apply a DumbVersion patch to a compatible Windows ISO.'
editLink: true
sidebarTitle: 'DumbVersion Patches'
sidebarGroup: downloads
sidebarOrder: 8
---

# DumbVersion Patches

A `.dvp` patch stores the differences between a supported base ISO and a target image. Applying a patch can produce another language or variation without downloading a complete ISO.

## Before you start

- Download the [DumbVersion Patcher](https://github.com/thecatontheceiling/DumbVersion/releases/) that matches your operating system and CPU architecture.
- Obtain the exact base ISO required for the patch. Many patches use the matching English (en-US) ISO; the patcher reports an incompatible source image.
- Use only patch files from a source you trust, and make sure you have the right to use the base image.

## Apply a patch

1. Create a new folder and place the patcher, base ISO, and `.dvp` patch file in it.
2. Run the patcher. It scans the folder and detects compatible images and patches.
3. Wait for it to create the patched ISO in the same folder. The source ISO is read-only and is not overwritten.

To process several patches, follow the patcher's instructions or drag the `.dvp` files onto its window.

For a video walkthrough, see the [upstream tutorial](https://massgrave.dev/dumbversion_tutorial.mp4). If the output is unexpected, verify the base ISO version, architecture, and integrity before trying again.
