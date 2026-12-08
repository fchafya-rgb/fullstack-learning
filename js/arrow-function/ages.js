/*
Напиши стрелочную функцию categorizeAge, которая принимает возраст и возвращает "ребёнок", "подросток" или "взрослый" в
зависимости от диапазона (придумай границы сам — например, до 12, 12-17, 18+). Используй if/else if/else внутри.
*/

const categorizeAge = age => {

    if (age <=10) {
        return 'ребёнок';

    } else if (age > 10 && age < 18) {
        return `подросток`;
    } else {
        return `взрослый`;
    }
}


console.log(categorizeAge(8), categorizeAge(15),categorizeAge(25))