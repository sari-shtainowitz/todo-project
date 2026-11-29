# ToDoList Fullstack & Deploy

פרויקט רשימת משימות מלא: קליינט, שרת ומסד נתונים בענן, כולם מפורסמים ב-Render.

## מבנה הפרויקט

| תיקייה | מה יש בה | טכנולוגיה |
|---|---|---|
| [`ToDoListReact`](./ToDoListReact) | הקליינט - ממשק רשימת המשימות | React (Create React App), axios |
| [`TodoApi`](./TodoApi) | השרת - API להוספה, עדכון, מחיקה ושליפה של משימות | .NET 9 Minimal API, Entity Framework, MySQL, Docker |
| [`render-services-api`](./render-services-api) | אפליקציה שמחזירה כ-JSON את רשימת השירותים בחשבון Render | Node.js, Express, Render API |

## קישורים לאפליקציות החיות

- **אתר:** https://todolistreact-k3db.onrender.com
- **שרת:** https://todoapi-yaru.onrender.com (רשימת המשימות: `/items`)

## איך זה מחובר

```
ToDoListReact (Static Site)  →  TodoApi (Web Service, Docker)  →  MySQL (Clever Cloud)
```

- **הקליינט** מקבל את כתובת השרת ממשתנה הסביבה `REACT_APP_API_URL`.
- **השרת** מקבל את מחרוזת החיבור למסד ממשתנה הסביבה `ConnectionStrings__ToDoDB`.
- **render-services-api** מקבל את מפתח ה-API של Render ממשתנה הסביבה `RENDER_API_KEY`.

סיסמאות ומפתחות לא נשמרים בקוד - הם מוגדרים כמשתני סביבה ב-Render.

## נתיבי ה-API של השרת

| Method | נתיב | פעולה |
|---|---|---|
| GET | `/items` | שליפת כל המשימות |
| POST | `/items` | הוספת משימה |
| PUT | `/items/{id}` | עדכון משימה (שם / סטטוס) |
| DELETE | `/items/{id}` | מחיקת משימה |

## הרצה מקומית

**שרת** (דורש MySQL מקומי ו-.NET 9):
```
cd TodoApi
dotnet run
```

**קליינט:**
```
cd ToDoListReact
npm install
npm start
```
