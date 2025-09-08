# فعال‌سازی سریع ویندوز و آفیس: راه‌حلی ۴۰ ثانیه‌ای

[![Readme](https://img.shields.io/badge/README_IN-فارسی-blue?logo=readme)](README-FA.md)  
[![Readme](https://img.shields.io/badge/README_IN-ENGLISH-blue?logo=readme)](README.md)  

# راهنمای جامع فعال‌سازی ویندوز و آفیس با روش‌های رسمی

> در این راهنما، با روش‌های متن‌باز و قابل اطمینانی مانند HWID، KMS، TSforge و سایر ابزارهای رسمی آشنا می‌شوید که امکان فعال‌سازی سریع، ایمن و بدون دردسر را برای ویندوز و آفیس فراهم می‌کنند.

نسخه به‌روز و جامع مطلب از طریق [[این لینک]] قابل دسترسی است

# روش 1. فعال‌سازی دائمی با HWID

برای اکثر کاربران، روش `HWID` ساده‌ترین راه برای دریافت لایسنس دیجیتال برای ویندوز ۱۰ و ۱۱ است.

<br/>

## مرحله ۱. باز کردن PowerShell به عنوان مدیر

### استفاده از نوار جستجو (پیشنهادی)

1. روی دکمه "Start" یا آیکون "Search" در نوار وظیف کلیک کنید
2. تایپ کنید: `powershell`
3. در نهایت روی `Run as administrator` کلیک کنید

<p align="center">
  <img src="https://github.com/user-attachments/assets/9b27cd4b-21d8-4970-98bb-3c97010e09bf" alt="اجرای-پاورشل-با-حالت-ادمین" width="840px" />
</p>

> _[برای آموزش روش‌های بیشتر برای اجرای پاورشل کلیک کنید][1]_

<br/>

## مرحله ۲. اجرای اسکریپت فعال‌سازی

دستور زیر را کپی کرده و، در پنجره PowerShell جای‌گذاری (با راست-کلیک) و سپس کلید `Enter` را فشار دهید.

**برای‌ ویندوز ۸ - ۱۰ - ۱۱:**

```powershell
irm https://get.activated.win | iex
```

**برای ویندوز ۷ و قبل‌تر:**

```powershell
iex ((New-Object Net.WebClient).DownloadString('https://get.activated.win'))
```

**در صورت بالا نیامدن اسکریپت:**

```powershell
iex (curl.exe -s --doh-url https://1.1.1.1/dns-query https://get.activated.win | Out-String)
```

<p align="center">
  <img src="https://github.com/user-attachments/assets/6b72787e-f5ad-47a2-ab2b-ae93de9f70bc" alt="جای‌گذاری-دستور-در-PowerShell" width="840px" />
</p>

<br/>

## مرحله ۳. انتخاب گزینه HWID

در منوی ظاهر شده. عدد `1` را فشار دهید تاHWID" Activation" انتخاب شود، سپس چند لحظه منتظر بمانید تا فرآیند کامل شود.

<p align="center">
  <img src="https://github.com/user-attachments/assets/8b119e05-d506-4c42-91cb-ac58c9a2f189" alt="انتخاب-متود-hwid" width="880px" />
</p>

تبریک 🎉  
ویندوز شما اکنون با لایسنس دیجیتال به صورت دائمی فعال شده است.

برای بررسی وضعیت فعال‌سازی `ویندوز ۱۰` از این طریق اقدام کنید:  
Settings > Update & Security > Activation [^1]

برای بررسی وضعیت فعال‌سازی `ویندوز ۱۱`، از این طریق اقدام کنید:  
Settings > System > Activation [^2]

<br/>

> [!NOTE]
>
> نکته مهم
> 
> دستور IRM در PowerShell یک اسکریپت را از یک URL مشخص دانلود می‌کند و دستور IEX آن را اجرا می‌کند.
> 
> همیشه قبل از اجرای دستور، URL را دوباره بررسی کنید و هنگام دانلود دستی فایل‌ها، از قابل اعتماد بودن منبع اطمینان حاصل کنید.
> 
> محتاط باشید، زیرا برخی با تغییر URL در دستور IRM، بدافزار را در قالب MAS منتشر می‌کنند.
>
> <br>

<br><br/>

# روش دوم. فعال‌سازی قانونی ویندوز با روش رسمی KMS، قابل تمدید هر ۱۸۰ روز

> [!IMPORTANT]
>
> پیش‌نیازها
>
> اتصال پایدار به اینترنت
> دسترسی ادمین برای CMD در کامپیوتر
> اتصال به VPN درصورت اجرا نشدن فرامین — دامنه‌ها فعلاً فیلتر نشده‌اند پس طبیعتاً برای اجرای دستورها نیازی به اتصال به VPN نیست

<br/>

## مرحله ۱. اجرای Command Prompt با مجوز مدیر سیستم

### استفاده از نوار جستجو (پیشنهادی)

1. روی دکمه "Start" یا آیکون "Search" در taskbar کلیک کنید
2. عبارت `cmd` یا `Command Prompt` را تایپ کنید
3. روی گزینه **Run as administrator** کلیک نمایید

<p align="center">
  <img src="https://github.com/user-attachments/assets/4465a2d3-6c93-4ee1-bb63-94ab7b8e06ac" alt="run-cmd-as-admin" width="840px" />
</p>

<br/>

> _[برای مشاهده روش‌های جایگزین، لطفاً اینجا کلیک کنید][2]_

<br/> 

## مرحله ۲. نصب کلید عمومی KMS

در پنجره Command Prompt، دستور زیر را اجرا کنید. حتماً `Your-License-Key` را با کلید مناسب از جدول زیر که با نسخه ویندوز شما هم‌خوانی دارد جایگزین کنید:

```powershel
slmgr /ipk Your-License-Key
```

<br/>

### تشخیص نسخه ویندوز شما

#### استفاده از میانبر کیبورد (پیشنهادی)

کلیدهای `Win (⊞) + Pause/Break` را همزمان فشار دهید. این کار بخش **About** را در **Settings** مستقیماً باز می‌کند و شما نسخه ویندوز خود را در زیر **Windows specifications** خواهید دید.

<p align="center">
  <img src="https://github.com/user-attachments/assets/647ef16b-9208-4ff3-a94b-825ffa99721f" alt="about-system" width="540px" />
</p>

<br/>

_[برای مشاهده روش‌های مختلف کلیک کنید][3]_

<br/>

لطفاً یکی از **کلیدهای لایسنس** را از لیست زیر که **با نسخه ویندوز شما مطابقت دارد** انتخاب کنید و آن را با عبارت `Your-License-Key` در دستور جایگزین کنید (با راست-کلیک).

<br/>

### لیست کلیدهای لایسنس حجمی GVLK

|       نسخه ویندوز       | کلید GVLK  |
|:---------------------:|:--------------:|
| TX9XD-98N7V-6WMQ6-BX7FG-H8Q99 |      Home |
| 3KHY7-WNT83-DGQKR-F7HPR-844BM |     Home N |
| 7HNRX-D7KGG-3K4RQ-4WPJ4-YTDFH |  Home sl [^3] |
| PVMJN-6DFY6–9CCP6–7BKTT-D3WVR |  Home cs [^4] |
| W269N-WFGWX-YVC9B-4J6C9-T83GX |  Professional |
| MH37W-N47XK-V7XM9-C7227-GCQG9 | Professional N |
| NW6C2-QMPVW-D7KKK-3GKT6-VCFB2 |   Education |
| 2WH4N-8QGBV-H22JP-CT43Q-MDWWJ |   Education N |
| NPPR9-FWDCX-D2C8J-H872K-2YT43 |   Enterprise |
| DPH2V-TTNVB-4X9Q3-TJR4H-KHJW4 |  Enterprise N |


<br/>

<p align="center">
  <img src="https://github.com/user-attachments/assets/d5d93702-7865-4552-85d0-6916b1331bc0" alt="Install-KMS-Key" width="580px" />
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/50c23cad-7690-49fb-bf1c-d1c7cc66f0fe" alt="install-KMS-keyy" width="580px" />
</p>

<br/>

## مرحله ۳. تنظیم آدرس سرور KMS

سپس، سیستم خود را به یک سرور KMS عمومی متصل کنید. این دستور را اجرا کنید:

```powershel
slmgr /skms kms8.msguides.com
```

<p align="center">
  <img src="https://github.com/user-attachments/assets/edd0835f-c314-4ef8-a87d-a33e29f3f7c0" alt="set-kms-server" width="580px" />
</p>

<br/>

## مرحله ۵. بررسی وضعیت فعال‌سازی

**همه چیز آماده است!**

### برای ویندوز ۱۰

**Settings → Update & Security → Activation** [^1]

### برای ویندوز ۱۱

**Settings → System → Activation** [^2]


<p align="center">
  <img src="https://github.com/user-attachments/assets/da52f1bb-79c9-45db-bade-a0f56cd0a739" alt="activated" width="880px" />
</p>

<br/>
### رفع مشکلات

- **خطای 0xC004F074:** معمولاً به این معنی است که اتصال اینترنت شما ناپایدار است یا سرور شلوغ است. مطمئن شوید که آنلاین هستید و دوباره دستور `slmgr /ato` را امتحان کنید.

- **این روش کار نمی‌کند؟** اگر همچنان مشکل دارید، روش **HWID** را از [**راهنمای اصلی**](./README-FA.md/#روش-1--فعال‌سازی-دائمی-با-HWID--امتحان-کنید)

**کنجکاو باشید 🤍**  
   
<br/>

[^1]: برای بررسی وضعیت فعال‌سازی ویندوز ۱۰، به مسیر زیر بروید: <br/> Settings → Update & Security → Activation <br/> وضعیت فعال‌سازی ویندوز در آنجا قابل مشاهده خواهد بود. اگر ویندوز فعال باشد، باید "Activated" را با تیک سبز ببینید.

[^2]: برای بررسی وضعیت فعال‌سازی ویندوز ۱۱، به مسیر زیر بروید: <br/> Settings → System → Activation <br/> وضعیت فعال‌سازی و جزئیات روش فعال‌سازی و حساب مایکروسافت و جزئیات مرتبط را مشاهده خواهید کرد.

[^3]: نسخه Home Single Language

[^4]: نسخه Home Country Specific

[این لینک]: https://nirevil.github.io/windows-activation/fa/
[1]: https://nirevil.github.io/windows-activation/fa/wa/#%D9%85%D8%B1%D8%AD%D9%84%D9%87-%DB%B1-%D8%A8%D8%A7%D8%B2-%DA%A9%D8%B1%D8%AF%D9%86-powershell-%D8%A8%D9%87-%D8%B9%D9%86%D9%88%D8%A7%D9%86-%D9%85%D8%AF%DB%8C%D8%B1
[2]: https://nirevil.github.io/windows-activation/fa/wa/kms#%D8%B1%D9%88%D8%B4-%D8%A8-%D8%A7%D8%B3%D8%AA%D9%81%D8%A7%D8%AF%D9%87-%D8%A7%D8%B2-run-box
[3]: https://nirevil.github.io/windows-activation/fa/wa/kms#%D8%B1%D9%88%D8%B4-%D8%A7%D9%84%D9%81-%D8%A7%D8%B3%D8%AA%D9%81%D8%A7%D8%AF%D9%87-%D8%A7%D8%B2-%D9%85%DB%8C%D8%A7%D9%86%D8%A8%D8%B1-%DA%A9%DB%8C%D8%A8%D9%88%D8%B1%D8%AF
