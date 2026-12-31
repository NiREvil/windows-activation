---
layout: doc
outline: deep
lang: fa-IR
dir: rtl
title: 'دانلود Windows LTSC'
description: 'راهنمای انتخاب نسخه‌های Windows LTSC و پیوندهای دانلود رسانه اصلی'
date: 2025-04-19
editLink: true
sidebarHide: true
---

# دانلود Windows LTSC

::: info همه پیوندهای دانلود به **فایل‌های اصلی** می‌رسند

- [سوالات متداول](./genuine-installation-media#سوالات-متداول)
- [روش بررسی اصالت فایل‌ها](./genuine-installation-media#تأیید-اصالت-فایلها)

ISOهای Evaluation مایکروسافت برای LTSC فقط جهت ارزیابی هستند و پس از دوره آزمایشی قابل استفاده دائمی نیستند. کاتالوگ اصلی نسخه‌های کامل را معرفی می‌کند.

:::

## LTSC چیست و آیا برای شما مناسب است؟

اگر مطمئن نیستید، از LTSC صرف‌نظر کنید و نسخه‌های کانال عمومی (Home، Pro، Enterprise و مانند آن) را انتخاب کنید.

مایکروسافت ویندوز 10 و 11 را از دو کانال سرویس‌دهی منتشر می‌کند:

- **GAC (کانال دسترسی عمومی):** برای کاربران عادی و سازمان‌ها؛ نسخه‌هایی مانند Home، Pro و Enterprise را شامل می‌شود. پشتیبانی همان بیلد معمولاً برای مصرف‌کننده‌ها ۲ سال و برای سازمان‌ها ۳ سال است؛ پس از آن باید به نسخه ویژگی جدیدتر ارتقاء دهید.
- **LTSC (کانال سرویس‌دهی بلندمدت):** برای دستگاه‌هایی طراحی شده که قابلیت‌ها و ویژگی‌هایشان باید ثابت بماند، مانند تجهیزات پزشکی یا صنعتی. پشتیبانی معمولاً ۵ سال برای Enterprise LTSC و ۱۰ سال برای IoT Enterprise LTSC است. LTSC کانال اصلی ویندوز نیست؛ بعضی نرم‌افزارها و بازی‌ها ممکن است چرخه عمر آن را دنبال نکنند و بسیاری از برنامه‌های Store را ندارد.

### دلایل انتخاب LTSC

- نمی‌خواهید هر سال ارتقاء قابلیت ویندوز را انجام دهید.
- برنامه‌های ازپیش‌نصب‌شده Store را نمی‌خواهید.
- برای ویندوز 10 به پشتیبانی طولانی‌تر نیاز دارید.

### دلایل پرهیز از LTSC

- ممکن است بازی‌ها و نرم‌افزارها پس از پایان عمر همان بیلد در GAC دیگر از آن پشتیبانی نکنند.
- برای اجرای بازی‌ها شاید لازم باشد برنامه‌های Store و Xbox را دستی نصب کنید.
- سخت‌افزار جدید ممکن است با بیلد LTSC چندساله سازگاری کامل نداشته باشد.
- ممکن است قابلیت‌های تازه GAC را دریافت نکنید.

### چند تصور نادرست

- **LTSC سریع‌تر است:** لزوماً نه. شاید به‌دلیل نبود بعضی برنامه‌های Store حافظه بیشتری آزاد باشد؛ نتیجه مشابهی را می‌توان با غیرفعال‌کردن [برنامه‌های پس‌زمینه و شروع خودکار](https://massgrave.dev/windows_ltsc_links#what-is-ltsc-and-is-it-the-right-choice-for-you) در GAC گرفت.
- **LTSC خصوصی‌تر است:** گزینه‌های دورسنجی آن با Enterprise در GAC تفاوتی ندارد.

## نصب برنامه Microsoft Store در LTSC

در Windows 11 LTSC 2024 و Windows 10 LTSC 2021، برنامه‌های Store به‌صورت پیش‌فرض نصب نیستند.

1. به اینترنت وصل شوید.
2. PowerShell را با دسترسی مدیر باز و دستور زیر را اجرا کنید:

```shell
wsreset -i
```

3. چند دقیقه برای نمایش اعلان نصب Store صبر کنید. در Windows 10 LTSC 2021 ممکن است خطای پیدا نشدن `cliprenew.exe` نمایش داده شود؛ می‌توان آن را نادیده گرفت.

پس از نصب Store می‌توانید App Installer را از [Microsoft Store](https://apps.microsoft.com/detail/9nb) دریافت کنید؛ این برنامه WinGet را هم در اختیار می‌گذارد. اگر نصب نشد، بسته [جایگزین](https://github.com/stdin82/htfx/releases/tag/v0.0.24) را ببینید.

## تفاوت نسخه‌های IoT و غیر IoT Enterprise LTSC

### Windows 11 LTSC 2024

| ویژگی | Enterprise LTSC | IoT Enterprise LTSC / IoT Enterprise Subscription LTSC |
| --- | --- | --- |
| TPM، Secure Boot، UEFI و ۴ گیگابایت RAM | الزامی است | [الزامی نیست](https://learn.microsoft.com/en-us/windows/iot/iot-enterprise/Hardware/System_Requirements?tabs=Windows11LTSC#optional-minimum-requirements)؛ برای IoT Enterprise 24H2 (غیر LTSC) نیز همین‌طور است |
| رمزگذاری خودکار دستگاه | فعال | غیرفعال |
| مدت پشتیبانی | ۵ سال | ۱۰ سال |
| فضای ذخیره‌سازی رزروشده | فعال | غیرفعال |
| مجوز دیجیتال HWID | پشتیبانی نمی‌شود | پشتیبانی می‌شود |
| دو نشست هم‌زمان RDP | خیر | بله |

نسخه IoT Enterprise LTSC برای بسیاری از سناریوها گزینه مناسب‌تری است. تفاوت IoT Enterprise LTSC و IoT Enterprise Subscription LTSC در پشتیبانی نسخه اشتراکی از مجوز اشتراک است. برای جابه‌جایی بین ادیشن‌های IoT و غیر IoT، کلید ادیشن موردنظر را در بخش فعال‌سازی Settings وارد کنید.

| نسخه | EditionID | کلید عمومی |
| --- | --- | --- |
| IoT Enterprise LTSC 2024 | `IoTEnterpriseS` | `KBN8V-HFGQ4-MGXVD-347P6-PDQGT` |
| Enterprise LTSC 2024 | `EnterpriseS` | `M7XTQ-FN8P6-TTKYV-9D4CC-J462D` |

### Windows 10 LTSC 2021

| ویژگی | Enterprise LTSC | IoT Enterprise LTSC |
| --- | --- | --- |
| پشتیبانی | [۵ سال، تا 2027](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-ltsc-2021) | [۱۰ سال، تا 2032](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-iot-enterprise-ltsc-2021) |
| فضای ذخیره‌سازی رزروشده | فعال | غیرفعال |
| مجوز دیجیتال HWID | پشتیبانی نمی‌شود | پشتیبانی می‌شود |
| مجوز KMS | پشتیبانی می‌شود | از به‌روزرسانی 19044.2788 پشتیبانی می‌شود |
| پشتیبانی پوشه `$OEM$` | بله | خیر؛ [اطلاعات بیشتر](./oem-folder) |

| نسخه | EditionID | کلید عمومی |
| --- | --- | --- |
| IoT Enterprise LTSC 2021 | `IoTEnterpriseS` | `QPM6N-7J2WJ-P88HH-P3YRH-YY74H` |
| Enterprise LTSC 2021 | `EnterpriseS` | `M7XTQ-FN8P6-TTKYV-9D4CC-J462D` |

نسخه‌های IoT و Enterprise از نظر باینری یکسان‌اند و تفاوت در مجوزدهی است. نسخه‌های قدیمی‌تر IoT Enterprise LTSC/LTSB 2019، 2016 و 2015 نیز ISO دارند، اما در آن‌ها فقط کلید OEM عمومی نسخه غیر IoT از پیش نصب شده است.

## ارتقاء از نسخه غیر LTSC با حفظ فایل‌ها و برنامه‌ها

برای راهنمای مهاجرت و ارتقاء، [راهنمای پایان پشتیبانی ویندوز 10](./windows10_eol) را ببینید.

## نصب تمیز IoT Enterprise LTSC به زبانی غیر از انگلیسی

ISO نسخه IoT LTSC فقط به زبان انگلیسی ارائه می‌شود. برای Windows 11 IoT Enterprise LTSC 2024، ISO معمولی LTSC 2024 را به زبان دلخواه بگیرید و از روش [PID.txt](./clean_install_windows#پشتیبانی-نشده) برای نصب نسخه IoT استفاده کنید. همچنین می‌توانید نسخه غیر IoT را نصب و سپس کلید `KBN8V-HFGQ4-MGXVD-347P6-PDQGT` را در صفحه فعال‌سازی Settings وارد کنید.

برای Windows 10 IoT Enterprise LTSC 2021، ISO غیر IoT LTSC 2021 را به زبان دلخواه نصب کنید و پس از نصب، کلید `QPM6N-7J2WJ-P88HH-P3YRH-YY74H` را در صفحه فعال‌سازی Settings وارد کنید. روش‌های نصب از ابتدا در نسخه 2021 پیچیده‌ترند و معمولاً مزیت خاصی ندارند.

## کاتالوگ فعلی دانلود

کاتالوگ پروژه اصلی رسانه‌های بررسی‌شده را به‌روز می‌کند:

- [باز کردن کاتالوگ رسمی Windows LTSC](https://massgrave.dev/windows_ltsc_links)

برای بررسی فایل دریافتی، [راهنمای رسانه نصب اصلی](./genuine-installation-media) را ببینید.
