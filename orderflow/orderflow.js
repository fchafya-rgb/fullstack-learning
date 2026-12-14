/*
TICKET #1 — Product Catalog
Feature
Normal priority
Backend

Описание от заказчика

Нам необходимо разработать базовый модуль каталога товаров для интернет-магазина.

Сейчас товары хранятся в массиве, но система не умеет искать их, проверять остатки и определять, какие товары доступны для покупки.
*/
/*
    2. Функциональные требования
1. Реализовать получение полного списка товаров.
2. Реализовать поиск товара по ID.
3. Если товар не найден, система должна сообщить об этом.
4. Реализовать проверку наличия товара на складе.
5. Если товара нет в наличии, система должна сообщить об этом.
6. Реализовать получение списка товаров, доступных для покупки.
7. Товар с некорректной ценой или остатком не должен считаться доступным.
*/

const products = [
    { id: 101, name: "Keyboard", price: 120, stock: 5 },
    { id: 102, name: "Mouse", price: 45, stock: 0 },
    { id: 103, name: "Monitor", price: 350, stock: 3 },
    { id: 104, name: "Headphones", price: 80, stock: 10 },
    { id: 105, name: "Webcam", price: 60, stock: 0 }
];



function getList () {
    return console.table(products)
}






let countID = 103;
const searchById = products.find((id) => countID ===id.id)



let searchProducts = 105;
const checkItem = products.find((products) => searchProducts ===  products.id)
let statusChekItem = '';

if (checkItem){
    if (checkItem.stock > 0 && checkItem.price > 0){
        statusChekItem = (`Товар ${checkItem.name} доступен для продажи`)
    } else {
        statusChekItem = (`Товар ${checkItem.name} не доступен для продажи`)
    }
} else {
    statusChekItem = (` Товар с ID ${searchProducts} не найдет, попробуйте ввести правильный ID`);
}
getList()
console.log(`Выберете действие
-------------------------------
1. Список товаро.
2. Поиск товара по id.
ID:${searchById.id} 
Наименование товара: ${searchById.name}
Цена товара: ${searchById.price} руб.
Остаток: ${searchById.stock} шт.
3. Проверка наличия товаров.
${statusChekItem}
4. Список доступных товаров для покупки.
`);