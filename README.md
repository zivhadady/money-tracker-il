<div align="center">

```text
 ┌─────────────────────────────────────────────────────────────────┐
 │  ~/money-tracker-il $ neofetch                                  │
 │                                                                 │
 │       .--.         money-tracker-il@localhost                   │
 │      |o_o |        ───────────────────────────────              │
 │      |:_/ |        Version   1.0.0                              │
 │     //   \ \       Runtime   Node.js ≥ 22  (node:sqlite)        │
 │    (|     | )      Vault     AES-256-GCM  ·  Scrypt KDF         │
 │   /'\_   _/`\      Sources   Banks · Credit · Gemel · Pension   │
 │   \___)=(___/      Runs on   localhost · Docker or Node         │
 │                    Mode      Local-First  ·  Zero-Knowledge     │
 │                                                                 │
 │  ~/money-tracker-il $ █                                         │
 └─────────────────────────────────────────────────────────────────┘
```

# Money Tracker IL

**מעקב הוצאות והכנסות למשפחה — Local-First, מוצפן, בבעלותך המלאה**

<p align="center">
  <a href="https://github.com/zivhadady/money-tracker-il/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/zivhadady/money-tracker-il/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  <img alt="Runs locally" src="https://img.shields.io/badge/runs-100%25%20local-success">
  <img alt="Docker: build locally" src="https://img.shields.io/badge/docker-build%20locally-2496ED?logo=docker&logoColor=white">
</p>

![Node](https://img.shields.io/badge/node-%E2%89%A522-339933?logo=nodedotjs&logoColor=white)
![SQLite](https://img.shields.io/badge/db-node%3Asqlite-003B57?logo=sqlite&logoColor=white)
![Encryption](https://img.shields.io/badge/vault-AES--256--GCM-success)

[🚀 התחלה מהירה](#-הפעלה-באמצעות-docker-מומלץ) ·
[📸 צילומי מסך](#-סיור-במערכת) ·
[📖 מדריך משתמש](./GUIDE.md) ·
[🏗️ ארכיטקטורה](#️-ארכיטקטורה-מודולרית) ·
[⚙️ CI](#️-ci-ואוטומציה-github-actions)

</div>

---

מערכת Local-First מאובטחת לניהול פיננסי אישי ומשפחתי: איסוף, סנכרון וניתוח נתונים מכל חשבונות הבנק, כרטיסי האשראי, קופות הגמל, הפנסיה ותוכניות החיסכון בישראל.

> [!TIP]
> **למדריך המשתמש המקיף צעד-אחר-צעד**: [GUIDE.md](./GUIDE.md)

## ✨ יכולות עיקריות

| | |
|---|---|
| 🏦 **סנכרון אוטומטי** | בנקים וכרטיסי אשראי ישראליים, כולל תמיכה ב-SMS OTP |
| 🧓 **חיסכון ופנסיה** | גמל-נט / פנסיה-נט, הר הביטוח והר הכסף |
| 🧠 **סיווג חכם** | סיווג אוטומטי, זיהוי כפילויות והעברות פנימיות |
| 📊 **דשבורד** | מדדי KPI, פילוח לפי קטגוריות, חשבונות, בני משפחה ומגמות |
| 🎯 **תקציבים ויעדים** | תקציבים חודשיים ויעדי חיסכון משפחתיים |
| 📥 **ייבוא CSV** | ייבוא קבצים מבנקים וכרטיסי אשראי |
| 🔐 **כספת מוצפנת** | AES-256-GCM עם סיסמת מאסטר — אפס ידע בצד השרת |

---

## 📸 סיור במערכת

> [!NOTE]
> כל צילומי המסך מציגים **נתוני הדגמה** (Demo Data) שנטענים אוטומטית בהפעלה הראשונה. אין בהם מידע אמיתי.

### 📊 דשבורד ותמונת מצב

![דשבורד](docs/screenshots/dashboard.png)

המסך הראשי מרכז את כל התמונה הפיננסית של המשפחה במקום אחד:

- **4 כרטיסי KPI** – סך הכנסות, סך הוצאות (נטו, ללא כפילויות), תזרים נטו ושיעור חיסכון, ויתרת עו"ש כוללת בכל הבנקים.
- **מגמת הכנסות מול הוצאות** – גרף עמודות רב-חודשי; לחיצה על עמודה פותחת את הדשבורד של אותו חודש.
- **התפלגות לפי קטגוריות** – גרף טבעת עם סכום ואחוז לכל קטגוריה (דיור, סופרמרקט, חינוך ועוד).
- **סינון חכם** בראש המסך – לפי חודש/תקופה, בן משפחה, סוג מקור (בנק / אשראי / גמל) או חשבון ספציפי, וייצוא הדוח ל-CSV.

### 📑 יומן תנועות מאוחד

![יומן תנועות](docs/screenshots/transactions.png)

כל התנועות מכל הבנקים וכרטיסי האשראי בטבלה אחת:

- חיפוש לפי בית עסק, הערה או כרטיס, וסינון לפי קטגוריה וסוג תנועה (הכנסות / הוצאות / חיובי אשראי).
- **שינוי קטגוריה בשורה יוצר חוק סיווג אוטומטי** לכל העסקאות העתידיות של אותו בית עסק.
- הצגת חשבון המקור, שיוך לבן משפחה, תשלומים והערות.
- חיובי כרטיס האשראי החודשיים בעו"ש מזוהים ומוחרגים, כך שאותה הוצאה לא נספרת פעמיים.

### 🏦 חשבונות בנק וכרטיסי אשראי

![חשבונות](docs/screenshots/accounts.png)

ניהול כל מקורות הכסף – בנקים, כרטיסי אשראי, קופות גמל, קרנות השתלמות וחשבונות מסחר:

- כרטיס לכל חשבון עם יתרה / חיוב מצטבר, מסגרת אשראי, סטטוס סנכרון ומועד עדכון אחרון.
- כפתורי **סנכרן** (משיכה אוטומטית מהבנק) ו-**ייבוא קובץ** לכל חשבון בנפרד.
- הוספת חשבונות חדשים ובני משפחה, ושיוך כל חשבון לבעליו או למשק הבית המשותף.

### 🎯 תקציב חודשי ויעדי חיסכון

![תקציבים](docs/screenshots/budgets.png)

- **בקרת תקציב לפי קטגוריה** – פס התקדמות לכל קטגוריה, עם התראה בולטת על חריגה (למשל: "חריגה של ₪653!"). לחיצה על הסכום מעדכנת את התקרה.
- **יעדי חיסכון משפחתיים** – קרן חירום, חופשה, רכב ועוד, עם אחוז התקדמות, תאריך יעד וכפתור הפקדה מהירה.

### 📥 ייבוא קובץ CSV מהבנק

![ייבוא CSV](docs/screenshots/import.png)

לבנקים שאין להם סנכרון אוטומטי, או לנתונים היסטוריים: בוחרים חשבון, מעלים קובץ CSV/TXT שהורד מאתר הבנק (או מדביקים טקסט ישירות מאקסל), והמערכת מייבאת ומסווגת את התנועות אוטומטית.

---

## 🔒 אבטחה ופרטיות (Security & Zero-Knowledge Vault)

- **הצפנת מסד הנתונים**: תמיכה בהצפנת מסד הנתונים כולו ב-**AES-256-GCM** וגזירת מפתחות ב-**Scrypt** באמצעות סיסמת מאסטר אישית.
- **הצפנת פרטי התחברות**: כל פרטי ההתחברות לבנקים ולחברות האשראי מוצפנים בצד השרת ואינם נשמרים כטקסט קריא.
- **ללא מידע אישי בריפו**: הקוד נקי ממידע אישי, עוגיות או סיסמאות; נתוני המשתמש נשמרים אך ורק בתיקיית `data/` המוגנת על ידי `.gitignore` ו-`.dockerignore`.

---

## 🏗️ ארכיטקטורה מודולרית

המערכת בנויה משכבות מופרדות (Server, DB ו-Services):

```text
money-tracker-il/
├── public/                      # ממשק המשתמש (HTML / CSS / JS)
├── src/
│   ├── server.js                # שרת HTTP ואתחול המערכת
│   ├── routes/                  # ניתוב API ועזרי HTTP
│   ├── db/                      # מסד נתונים, כספת ונתוני הדגמה
│   └── services/                # לוגיקה עסקית ואינטגרציות
├── test/                        # סדרת בדיקות מבודדת
├── scripts/                     # כלי lint ואבטחת קבצים
├── data/                        # נתוני המשתמש (לא נכנס ל-Git)
├── Dockerfile
└── docker-compose.yml
```

<details>
<summary><b>שרת וניתוב</b></summary>

- `src/server.js` – שרת HTTP, הגשת קבצי ממשק המשתמש (`public/`) ואתחול המערכת.
- `src/routes/apiRouter.js` ו-`src/routes/httpHelpers.js` – ניתוב בקשות ה-API, בדיקת תקינות (`/api/health`) ועזרי HTTP.

</details>

<details>
<summary><b>מסד נתונים ואבטחה</b></summary>

- `src/db/database.js` – ניהול מסד הנתונים (`node:sqlite`) ושמירת הכספת המוצפנת.
- `src/db/seedService.js` – יצירת נתוני הדגמה (Demo Data) לבדיקה והיכרות עם המערכת.
- `src/services/cryptoService.js` – הצפנת AES-256-GCM, גזירת מפתחות Scrypt ויצירת מזהים ייחודיים לתנועות.
- `src/services/vaultService.js` – ניהול הכספת המוצפנת (הגדרה, נעילה ופתיחה).

</details>

<details>
<summary><b>שירותי ליבה</b></summary>

- `src/services/dashboardService.js` – חישוב מדדי KPI, פילוח לפי קטגוריות, חשבונות, בני משפחה ומגמות חודשיות.
- `src/services/transactionService.js` – ניהול תנועות, זיהוי כפילויות, סיווג אוטומטי וניהול חוקי סיווג.
- `src/services/categorizerService.js` – מנוע סיווג מובנה וזיהוי חיובי אשראי והעברות פנימיות למניעת ספירה כפולה.
- `src/services/accountService.js` – ניהול חשבונות וכרטיסים, מטא-דאטה ומעקב סנכרונים.
- `src/services/budgetService.js` – ניהול יעדי חיסכון ותקציבים חודשיים.
- `src/services/memberService.js` – ניהול פרופילי בני המשפחה.

</details>

<details>
<summary><b>אינטגרציות וייבוא נתונים</b></summary>

- `src/services/scraperService.js` – סקרייפינג מול בנקים וכרטיסי אשראי ישראליים (`israeli-bank-scrapers`).
- `src/services/otpCoordinator.js` – תיאום קודי אימות דו-שלבי (SMS OTP) בחלון קופץ ייעודי ב-UI.
- `src/services/importService.js` – ייבוא תנועות מקובצי CSV של בנקים וכרטיסי אשראי ישראליים.
- `src/services/gemelNetApiService.js` – אינטגרציה ישירה מול ה-API הממשלתי (גמל-נט / פנסיה-נט ב-`data.gov.il`).
- `src/services/govScraperService.js` – חיבור למערכת ההזדהות הלאומית (הר הביטוח והר הכסף).

</details>

---

## 🐳 הפעלה באמצעות Docker (מומלץ)

הפעלת המערכת בקונטיינר הכולל את כל תלויות הדפדפן (`Chromium`) עבור משיכת נתונים אוטומטית:

```bash
# בניית התמונה מהקוד המקומי והפעלת הקונטיינר ברקע
docker compose up -d --build

# עדכון לגרסה חדשה: משיכת הקוד העדכני ובנייה מחדש
git pull && docker compose up -d --build

# צפייה בלוגים
docker compose logs -f

# כיבוי המערכת
docker compose down
```

המערכת זמינה בדפדפן בכתובת: **http://localhost:3000**

הנתונים נשמרים באופן קבוע בתיקיית `data/` במחשב המארח.

> [!IMPORTANT]
> המערכת רצה **רק מקומית במחשב שלך**. אין פריסה לענן, לשרת חיצוני או ל-Container Registry; הקוד מופץ אך ורק דרך ריפו ה-GitHub, וכל משתמש בונה ומריץ אותו אצלו.

---

## 💻 הפעלה מקומית (ללא Docker)

דרישות קדם: **Node.js 22 ומעלה** (עבור תמיכה מובנית ב-`node:sqlite`).

```bash
# התקנת תלויות
npm install

# בדיקות תחביר ואבטחת קבצים
npm run lint

# הרצת בדיקות
npm test

# הפעלת השרת
./start.sh
# או:
npm start
```

| משתנה סביבה | ברירת מחדל | תיאור |
|---|---|---|
| `PORT` | `3000` | פורט השרת |
| `DATA_DIR` | `./data` | תיקיית הנתונים |

---

## ⚙️ CI ואוטומציה (GitHub Actions)

הריפו כולל תהליך אינטגרציה רציפה (CI) תחת `.github/workflows/`. אין שלב הפצה (CD): הקוד נמצא בריפו, וההרצה מקומית בלבד.

```text
  push / PR ──► CI ──► lint ──► test (Node 22, 24) ──► docker build ──► smoke tests
```

- **CI (`.github/workflows/ci.yml`)** – מורץ אוטומטית בכל `push` ו-`pull_request` לענף הראשי **כאשר קוד, בדיקות או הגדרות בנייה משתנים** (מתעלם משינויי תיעוד כגון `README.md` / `GUIDE.md`):
  - אימות תחביר כל קובצי ה-JS ווידוא שאין קובצי מסד נתונים או מפתחות פרטיים ב-Git (`npm run lint`).
  - הרצת סדרת הבדיקות המודולרית על **Node.js 22 ו-24** בתיקיית נתונים מבודדת (`npm test`).
  - בניית תמונת ה-Docker והרצת בדיקות Smoke חיות מול `/api/health`, `/api/meta` ו-Chromium.
- **Dependabot (`.github/dependabot.yml`)** – בדיקה שבועית של עדכונים ל-`israeli-bank-scrapers`, תמונת הבסיס של Docker ו-GitHub Actions.

---

<div align="center">

```text
  [ OK ] vault unlocked   [ OK ] data stays local   [ OK ] your money, your machine
```

<sub>Built with 🐧 + ☕ in Israel</sub>

</div>
