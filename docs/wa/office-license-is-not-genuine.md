---
layout: doc
outline: deep
title: 'Get genuine Office'
description: 'Office Click-to-Run builds since February 2021, that are activated with KMS check the existence of a KMS server name in the registry'
date: 2024-08-05
editLink: true
sidebarTitle: 'Office License Is Not Genuine'
sidebarGroup: technical
sidebarOrder: 4
---

# 'Get genuine Office' banner

<img width="1118" height="87" alt="image" src="https://github.com/user-attachments/assets/80014636-3c17-4509-a3fc-4a63e436a240" />

Office Click-to-Run has checked volume-license configuration since February 2021. These checks can display a "Get genuine Office" banner when the registered KMS host is missing or flagged. Some genuine Office 2024 volume-license installations may also show the banner because the checks were not updated for the PerpetualVL2024 channel.

## Why does the banner appear?

- Office checks for the KMS host configuration when a volume-licensed Click-to-Run installation is used. If the host is missing, Office may report that it is not properly licensed.
- 32-bit Office on 64-bit Windows also checks the corresponding `WOW6432Node` registry location.
- Office may flag a registered KMS host. Use only a host supplied by your organization's licensing administrator.
- These checks are not performed in the same way for properly installed PerpetualVL2019 and PerpetualVL2021 editions. Genuine PerpetualVL2024 users may still see the banner because the checks have not been updated for that channel.

## What should I do?

If you use a properly licensed volume edition, confirm the KMS host and Office deployment channel with your organization's licensing administrator. Do not configure a public KMS server.

For supported Office activation guidance, see the [MAS guide](./index#step2). You can also review the official [Office deployment guide](./office_c2r).

::: info Office sign-in banner

If Office says that you need to sign in or that stored credentials are out of date, open the **Account** tab, sign out, then sign in again if needed. If the message remains, see the [troubleshooting guide](./troubleshoot).

:::

## Troubleshoot  

::: danger Troubleshoot

- If you need any help regarding this, first review the [**FAQ section**](./faq) — your answer will most likely be there.  

- If your issue persists — You can [**Contact Us**](./troubleshoot).

:::
