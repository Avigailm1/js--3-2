
// ב

// 1. החלפנו const ב-let כדי שנוכל להציב מערך חדש
let fruits = ["בננה", "תפוח", "ענבים"];

fruits = fruits.concat(["תות"]);

// 2. תיקנו את שגיאת הכתיב lenght ל-length
console.log("יש " + fruits.length + " פירות");

// 3. השתמשנו ב-toSorted כדי ליצור מערך ממוין חדש
const sortedFruits = fruits.toSorted();

console.log(sortedFruits);
console.log(fruits);

// 4. יצרנו העתק אמיתי באמצעות spread
const backup = [...fruits];

backup.push("אפרסק");

console.log("במקור יש " + fruits.length + " פירות");

// 5. החלפנו <= ב-< כדי לא לחרוג מגבולות המערך
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
