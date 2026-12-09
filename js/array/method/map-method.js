/*
С помощью .map() создай новый массив, где к каждой цене добавлен НДС 20%
*/

const price = [100, 250, 80, 500, 60]

const newPrice = price.map((price) => price * 1.2);

console.log(newPrice);