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
student.address.city = "Самара";
let totalSumGrades = student.grades.reduce((acc,a) => a+ acc,0);

console.log(`1. ${student.grades[1]}
2. ${cityBefore}
3. ${student.grades}
4. ${student.address.city}
5. ${totalSumGrades}`);
