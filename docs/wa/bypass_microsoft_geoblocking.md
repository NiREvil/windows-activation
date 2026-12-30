---
layout: doc
outline: deep
title: 'Regional Access to Microsoft Downloads'
description: 'Troubleshoot Office download errors caused by regional access restrictions.'
editLink: true
sidebarTitle: 'Regional Download Guidance'
sidebarGroup: downloads
sidebarOrder: 11
---

# Regional Access to Microsoft Downloads

Microsoft availability can vary by location because of legal and regional restrictions. Availability and affected services can change; follow the laws and Microsoft terms that apply where you are.

## Office download errors

An Office online installer may display **“Command not supported”** or report that it could not download a required file. Office can retain a detected country code in the current user's registry, so a stale value may continue to affect later download attempts.

If you are in a region where the download is permitted and the saved value is incorrect, remove that value so Office can detect the region again. First confirm that the value exists; skip this step if it does not:

```cmd
reg delete "HKCU\Software\Microsoft\Office\16.0\Common\ExperimentConfigs\Ecs" /v CountryCode /f
```

This does not change Microsoft service availability or authorize access where it is restricted. Do not substitute a different country code to evade a legal or account restriction.

If online setup still fails, use an official offline installer available to your account, or contact your organization’s Microsoft 365 administrator. See the [Office C2R download guide](./office_c2r_links) and [custom installation guide](./office_c2r).

## Microsoft Store

Store availability and app features differ by region. Check the Microsoft Store and Windows region settings for your actual location, and consult Microsoft support if an expected feature is unavailable.
