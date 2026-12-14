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



function getList () { // Вывод списка
    return console.table(products)
}



function searchById (idSearch){ // Поиск товара по id
    const foundProduct = products.find((idObject) => idSearch === idObject.id)
    return foundProduct ? `ID: ${foundProduct.id}
Наименование: ${foundProduct.name}
Цена: ${foundProduct.price} руб.
Остаток: ${foundProduct.stock} шт` : `ID: ${idSearch} не найден`
}



function searchProduct (product) {
const checkItem = products.find((products) => product ===  products.id)
if (checkItem){
    if (checkItem.stock > 0 && checkItem.price > 0){
        return (`Товар ${checkItem.name} доступен для продажи`)
    } else {
        return (`Товар ${checkItem.name} не доступен для продажи`)
    }
} else {
    return (`Товар с ID ${product} не найден, попробуйте ввести правильный ID`);
}
}



getList()
console.log(searchById(103));
console.log(searchProduct(111));


