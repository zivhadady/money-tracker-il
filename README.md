# Money Tracker IL (מעקב הוצאות והכנסות למשפחה)

[![CI](https://github.com/zivhadady/money-tracker-il/actions/workflows/ci.yml/badge.svg)](https://github.com/zivhadady/money-tracker-il/actions/workflows/ci.yml)
[![CD](https://github.com/zivhadady/money-tracker-il/actions/workflows/cd.yml/badge.svg)](https://github.com/zivhadady/money-tracker-il/actions/workflows/cd.yml)

מערכת Local-First מאובטחת לניהול פיננסי אישי ומשפחתי: איסוף, סנכרון וניתוח נתונים מכל חשבונות הבנק, כרטיסי האשראי, קופות הגמל, הפנסיה ותוכניות החיסכון בישראל.

📖 **למדריך המשתמש המקיף צעד-אחר-צעד**: [GUIDE.md](./GUIDE.md)

---

## 🔒 אבטחה ופרטיות (Security & Zero-Knowledge Vault)

- **הצפנת מסד הנתונים**: תמיכה בהצפנת מסד הנתונים כולו ב-**AES-256-GCM** וגזירת מפתחות ב-**Scrypt** באמצעות סיסמת מאסטר אישית.
- **הצפנת פרטי התחברות**: כל פרטי ההתחברות לבנקים ולחברות האשראי מוצפנים בצד השרת ואינם נשמרים כטקסט קריא.
- **ללא מידע אישי בריפו**: הקוד נקי ממידע אישי, עוגיות או סיסמאות; נתוני המשתמש נשמרים אך ורק בתיקיית `data/` המוגנת על ידי `.gitignore` ו-`.dockerignore`.

---

## 🏗️ ארכיטקטורה מודולרית

המערכת בנויה משכבות מופרדות (Server, DB ו-Services):

### שרת וניתוב
- `src/server.js` – שרת HTTP, הגשת קבצי ממשק המשתמש (`public/`) ואתחול המערכת.
- `src/routes/apiRouter.js` ו-`src/routes/httpHelpers.js` – ניתוב בקשות ה-API, בדיקת תקינות (`/api/health`) ועזרי HTTP.

### מסד נתונים ואבטחה
- `src/db/database.js` – ניהול מסד הנתונים (`node:sqlite`) ושמירת הכספת המוצפנת.
- `src/db/seedService.js` – יצירת נתוני הדגמה (Demo Data) לבדיקה והיכרות עם המערכת.
- `src/services/cryptoService.js` – הצפנת AES-256-GCM, גזירת מפתחות Scrypt ויצירת מזהים ייחודיים לתנועות.
- `src/services/vaultService.js` – ניהול הכספת המוצפנת (הגדרה, נעילה ופתיחה).

### שירותי ליבה
- `src/services/dashboardService.js` – חישוב מדדי KPI, פילוח לפי קטגוריות, חשבונות, בני משפחה ומגמות חודשיות.
- `src/services/transactionService.js` – ניהול תנועות, זיהוי כפילויות, סיווג אוטומטי וניהול חוקי סיווג.
- `src/services/categorizerService.js` – מנוע סיווג מובנה וזיהוי חיובי אשראי והעברות פנימיות למניעת ספירה כפולה.
- `src/services/accountService.js` – ניהול חשבונות וכרטיסים, מטא-דאטה ומעקב סנכרונים.
- `src/services/budgetService.js` – ניהול יעדי חיסכון ותקציבים חודשיים.
- `src/services/memberService.js` – ניהול פרופילי בני המשפחה.

### אינטגרציות וייבוא נתונים
- `src/services/scraperService.js` – סקרייפינג מול בנקים וכרטיסי אשראי ישראליים (`israeli-bank-scrapers`).
- `src/services/otpCoordinator.js` – תיאום קודי אימות דו-שלבי (SMS OTP) בחלון קופץ ייעודי ב-UI.
- `src/services/importService.js` – ייבוא תנועות מקובצי CSV של בנקים וכרטיסי אשראי ישראליים.
- `src/services/gemelNetApiService.js` – אינטגרציה ישירה מול ה-API הממשלתי (גמל-נט / פנסיה-נט ב-`data.gov.il`).
- `src/services/govScraperService.js` – חיבור למערכת ההזדהות הלאומית (הר הביטוח והר הכסף).

---

## 🐳 הפעלה באמצעות Docker (מומלץ)

הפעלת המערכת בקונטיינר הכולל את כל תלויות הדפדפן (`Chromium`) עבור משיכת נתונים אוטומטית:

```bash
# בנייה או הפעלת הקונטיינר ברקע
docker compose up -d

# משיכת התמונה העדכנית ביותר מ-GitHub Container Registry
docker compose pull && docker compose up -d

# צפייה בלוגים
docker compose logs -f

# כיבוי המערכת
docker compose down
```

המערכת זמינה בדפדפן בכתובת: **http://localhost:3000**

הנתונים נשמרים באופן קבוע בתיקיית `data/` במחשב המארח.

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

> ניתן לשנות את פורט השרת באמצעות משתנה הסביבה `PORT` (ברירת מחדל: `3000`) ואת תיקיית הנתונים באמצעות `DATA_DIR` (ברירת מחדל: `./data`).

---

## ⚙️ CI/CD ואוטומציה (GitHub Actions)

הריפו כולל תהליכי אינטגרציה והפצה רציפה מלאים תחת `.github/workflows/`:

- **CI (`.github/workflows/ci.yml`)** – מורץ אוטומטית בכל `push` ו-`pull_request` לענף הראשי **כאשר קוד, בדיקות או הגדרות בנייה משתנים** (מתעלם משינויי תיעוד כגון `README.md` / `GUIDE.md`):
  - אימות תחביר כל קובצי ה-JS ווידוא שאין קובצי מסד נתונים או מפתחות פרטיים ב-Git (`npm run lint`).
  - הרצת סדרת הבדיקות המודולרית על **Node.js 22 ו-24** בתיקיית נתונים מבודדת (`npm test`).
  - בניית תמונת ה-Docker והרצת בדיקות Smoke חיות מול `/api/health`, `/api/meta` ו-Chromium.
- **CD (`.github/workflows/cd.yml`)** – הפצה רציפה אוטומטית **רק בעת שינוי קוד אפליקציה או הגדרות קונטיינר** (`src/`, `public/`, `package*.json`, `Dockerfile` וכו'):
  - בנייה והעלאה של תמונת הקונטיינר ל-**GitHub Container Registry** (`ghcr.io/zivhadady/money-tracker-il:latest`) יחד עם חתימת Build Provenance.
  - ביצירת תגית גרסה (`git tag v1.1.0 && git push origin v1.1.0`) מופק אוטומטית **GitHub Release** מתועד עם תגיות SemVer מתאימות ב-GHCR.
  - תמיכה מובנית בפריסה אוטומטית לשרת עצמאי ב-SSH: הגדירו Variable בשם `ENABLE_SSH_DEPLOY=true` בסביבת `production` יחד עם הסודות `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY` (ואופציונלית `DEPLOY_PORT`, `DEPLOY_PATH`, `GHCR_READ_TOKEN`).
- **Dependabot (`.github/dependabot.yml`)** – בדיקה שבועית של עדכונים ל-`israeli-bank-scrapers`, תמונת הבסיס של Docker ו-GitHub Actions.
