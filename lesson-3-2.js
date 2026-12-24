// א1

// א1

const months = [
    "ינואר", "פברואר", "מרץ", "אפריל",
    "מאי", "יוני", "יולי", "אוגוסט",
    "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
];

const days = [
    "ראשון", "שני", "שלישי", "רביעי",
    "חמישי", "שישי", "שבת"
];

function formatHebrewDate(date) {
    return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}

function addDays(date, count) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + count);
    return newDate;
}

function isWeekend(date) {
    return date.getDay() === 5 || date.getDay() === 6;
}

// בדיקות

const today = new Date();

console.log(formatHebrewDate(today));

const futureDate = addDays(today, 30);

console.log(formatHebrewDate(futureDate), isWeekend(futureDate));

console.log(formatHebrewDate(today));

//א2

// א2

const list = ["חלב", "לחם", "ביצים"];

// הוספה
list.push("גבינה");
list.unshift("מים");

console.log(list.join(", "));

// הוצאה
const lastItem = list.pop();
const firstItem = list.shift();

console.log("הוצאנו:", lastItem, firstItem);
console.log("נשאר:", list);

// באמצע
const breadIndex = list.indexOf("לחם");

if (breadIndex !== -1) {
    list.splice(breadIndex, 1);
}

const eggsIndex = list.indexOf("ביצים");
list.splice(eggsIndex + 1, 0, "שוקולד");

console.log("אחרי השינויים:", list);

// מערכים חדשים
const sortedList = list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];

copy.push("עוגיות");

console.log("ממויין:", sortedList);
console.log("הפוך:", reversedList);
console.log("המקורי:", list);
console.log("העתק:", copy);
console.log("אורך מקורי:", list.length);
console.log("אורך העתק:", copy.length);

// החלפת הפריט הראשון בלי לשנות את המקורי
const newList = list.with(0, "יוגורט");

console.log("המערך החדש:", newList);
console.log("המערך המקורי:", list);

// פונקציה
function addItem(items, item) {
    return [...items, item];
}

let shopping = [];

shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "לחם");

console.log("רשימת קניות חדשה:", shopping);

