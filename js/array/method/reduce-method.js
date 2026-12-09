/*
Посчитай общую сумму всех цен, используя .reduce().
*/

const price = [100, 250, 80, 500, 60]

let sumPrice = price.reduce((acc, a) => acc + a, 0);

console.log(sumPrice);

