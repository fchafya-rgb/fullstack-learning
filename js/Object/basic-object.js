/*
1.Выведи вторую оценку студента.
2.Выведи город.
3.Добавь студенту ещё одну оценку: 4.
4.Поменяй город на "Самара".
5.Выведи сумму всех оценок.
*/

const student = {
    name: "Анна",
    grades: [4, 5, 3, 5],
    address: {
        city: "Казань",
        street: "Баумана"
    }
};

student.grades.push(4);
let cityBefore = student.address.city;
const addressCopy = {...student.address};

student.address.city = "Самара";
console.log("Оригинал:" + student.address.city)
console.log("Копия:" + addressCopy.city);
let totalSumGrades = student.grades.reduce((acc,a) => a+ acc,0);

console.log(`1. ${student.grades[1]}
2. ${cityBefore}
3. ${student.grades}
4. ${student.address.city}
5. ${totalSumGrades}`);

const copyStudent = structuredClone(student); // Копировать объект с вложенными объектами
copyStudent.grades.push(100);
copyStudent.address.city = "Уфа";
console.log(copyStudent.grades, copyStudent.address.city);
console.log(student.grades, student.address.city);

const prices = { apple: 50, banana: 30, orange: 70 };

Object.keys(prices);    // ["apple", "banana", "orange"]  (массив ключей)
Object.values(prices);  // [50, 30, 70]                   (массив значений)
Object.entries(prices); // [["apple", 50], ["banana", 30], ["orange", 70]]  (массив пар)

for (const key in prices) {
    console.log(key, prices[key]);
}


// Выведи каждый товар в формате milk: 80, каждый с новой строки.
// Посчитай и выведи общую стоимость корзины.
// Выведи названия только тех товаров, которые стоят дороже 100.

const cart = { milk: 80, bread: 40, cheese: 250, eggs: 110 };
let totalSumItem = 0;
let overPrice =[];
for (const items in cart) {
    console.log(items+":", cart[items])
    totalSumItem = totalSumItem + cart[items];

    if (cart[items] > 100){
        overPrice.push(items);
    }
}

console.log("Товары дороже 100р:" + overPrice);
console.log("Общая стоимость:" + totalSumItem)


/*
1.Выведи среднюю температуру по всем городам.
2.Выведи через запятую с пробелом названия городов, где температура выше нуля.
3.Выведи, сколько городов холоднее -3.
*/
const temps = { moscow: -5, sochi: 12, kazan: -8, samara: -2, ufa: 3 };
const totalSumTempCity = Object.values(temps).reduce((acc, items) => items + acc, 0)
let tempLength = Object.values(temps).length;
console.log(`1. Средняя температура: ${totalSumTempCity / tempLength}`);

const moreZeroTempCity = Object.entries(temps)
    .filter(t => t[1] > 0)
    .map(t => t[0])
    .join(", ")
console.log(`2. Температура больше 0: ${moreZeroTempCity}`);

const coldCity = Object.values(temps).filter(t => t < -3).length
console.log(`Кол-во городов, где холоднее]е -3: ${coldCity}`);