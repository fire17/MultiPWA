# MultiPWA

[פתיחת הדמו](https://multipwa.akeyo.io/) · [כוכב כחול](https://multipwa.akeyo.io/star-blue/) · [רוח ורודה](https://multipwa.akeyo.io/ghost-pink/)

<div dir="rtl" lang="he">

בוחרים דמות וצבע ויוצרים אייקון למסך הבית באייפון. יש 36 שילובים, ולכל אחד מהם שם, רקע והודעה משלו.

### התקנה באייפון

1. פותחים את הדמו ב־Safari. בוחרים **שיתוף ← הוספה למסך הבית**, מפעילים **פתיחה ביישום רשת** אם האפשרות מוצגת ומקישים על **הוסף**.
2. פותחים את MultiPWA ממסך הבית. בוחרים דמות וצבע. **שמירה** מוסיפה את השילוב לאוסף המקומי.
3. מקישים על **פתיחת האפליקציה**. בחלון שנפתח חוזרים על שלבי ההוספה למסך הבית לכל שילוב בנפרד. אם הפעולה חסרה, בודקים ב״עריכת פעולות״ או מעתיקים את הקישור ל־Safari.
4. פותחים כל אחד מהאייקונים החדשים ממסך הבית. הכיתוב ״אפליקציה עצמאית״ מופיע בהפעלה עצמאית. בתצוגה בדפדפן רואים גם הוראות התקנה.

האוסף נשמר בנפרד בכל דפדפן או התקנה. הסרה מהאוסף משאירה את האייקון במסך הבית.

</div>

## How it works

This is a static GitHub Pages site. All art, scripts and fonts are served locally. No backend, account, analytics or share API is involved.

- The root redirects to `./hub/`. Each ordinary link opens a sibling directory outside the hub’s scope. Apple describes how [out-of-scope navigation opens Safari View Controller on iOS](https://developer.apple.com/videos/play/wwdc2023/10120/). On iOS 17 and later, that view supports [adding a web app to the Home Screen](https://support.apple.com/he-il/guide/iphone/iphea86e5236/ios). Confirmation belongs to iOS.
- `catalog.mjs` defines the six characters, six colors and 36 messages. `art.mjs` draws the original SVG artwork. The build renders a separate HTML document, web manifest, scope, start URL, service worker, 180px Apple touch icon and 192px and 512px PNGs per app. Web manifest IDs are stable origin-relative identifiers. Asset paths and navigation work at the domain root or a project subpath.
- Only the hub reads the local collection. Each mini app can start with empty storage. A scope-specific service worker caches its own assets after a successful online visit. Each installation may need its own first online load. A waiting update takes over after the old app windows close.

## Build and check

Use Node.js 24 with npm. From the repository root run

```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the local hub](http://127.0.0.1:8080/). The tests check the hub and all 36 launchers, including unique IDs, isolated scopes, localized names, icon sizes and uniqueness. GitHub Actions builds, tests and publishes only `dist/` on pushes to `main`. The custom domain is configured in Pages settings. After deployment, `node test/live.mjs` compares the built files against the public HTTPS responses.

Rubik is bundled under the [SIL Open Font License](https://multipwa.akeyo.io/Rubik-LICENSE.txt).
