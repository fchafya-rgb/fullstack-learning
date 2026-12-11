/*Задача 1. Поиск ID в базе (.find)
Дан массив идентификаторов пользователей: const userIds = [104, 209, 315, 402, 518];.
Найди первый ID, который больше 300. Если такого нет, верни undefined.
*/
let userIds = [104, 209, 315, 402, 518];
const searchById = userIds.find((userIds) => userIds > 300);
console.log(`Task №1: ${searchById}`);
/*
Задача 2. Проверка прав доступа (.some)
Дан массив ролей текущего пользователя: const roles = ['user', 'editor', 'moderator'];.
Проверь, есть ли у пользователя роль 'admin'. Результат должен быть булевым (true или false).
*/
const roles = ['user', 'editor', 'moderator'];
const hasAdmin = roles.some(roles => roles === 'admin');
console.log(`Task 2: Has admin: ${hasAdmin}`)
/*
Задача 3. Валидация цен перед выгрузкой (.every)
Дан массив цен товаров: const prices = [120, 450, 890, 0, 340];.
Проверь, что все товары в списке имеют цену строго больше 0.
*/
const price = [120, 450, 890, 0, 340];
const everyPrice = price.every(every => every > 0);
console.log(`Task 3: all price > 0: ${everyPrice}`);
/*
Задача 4. Форматирование тегов для API (.map)
Дан массив хештегов без решётки: const tags = ['js', 'backend', 'nodejs', 'api'];.
Получи новый массив, где перед каждым словом стоит символ # (например: ['#js', '#backend', ...]).
 */
const tags = ['js','backend','nodejs','api'];
const newTags = tags.map(tags => '#' + tags);
console.log(`Task 4:${newTags}`);
/*
 Задача 5. Очистка логов от пустых строк (.filter)
Дан массив логов сервера: const logs = ['INFO: start', '', 'ERROR: timeout', '', 'INFO: ok'];.
Оставь в новом массиве только непустые строки (длина больше 0).
*/
const logs = ['INFO: start','','ERROR: timeout','','INFO: ok'];
const editLogs = logs.filter(logs => logs.length > 0);
console.log(`Task 5 Edit logs:${editLogs}`);
/*
Задача 6. Проверка чёрного списка (.includes)
Дан массив забаненных IP-адресов: const bannedIps = ['192.168.1.1', '10.0.0.5', '172.16.0.2'];.
Напиши функцию isIpAllowed(ip), которая возвращает true, если IP не находится в чёрном списке, и false, если забанен.
*/
const bannedIps = ['192.168.1.1', '10.0.0.5', '172.16.0.2'];
const isIpAllowed = ip => !bannedIps.includes(ip);
console.log(`Task 6: white ip: ${isIpAllowed('192.168.10.1')}`);
/*
Задача 7. Топ-3 самых дорогих заказа (.sort + .slice)
Дан массив сумм заказов за день: const dailyOrders = [450, 1200, 300, 5400, 890, 3100];.
Получи новый массив из 3 самых крупных заказов, отсортированных от большего к меньшему. (Важно: не сломай исходный массив dailyOrders!)
*/
const dailyOrders = [450, 1200, 300, 5400, 890, 3100];
const sortDailyOrders = dailyOrders.slice(0,dailyOrders.length).sort((a,b) => b - a).slice(0,3)
console.log(`Task 7: ${sortDailyOrders}`)
/*
Задача 8. Удаление дубликатов из списка email (.filter + .indexOf или Set)
Дан массив почт, куда по ошибке попали дубли:
const emails = ['a@test.ru', 'b@test.ru', 'a@test.ru', 'c@test.ru', 'b@test.ru'];.
Получи массив только уникальных адресов.
*/
const emails = ['a@test.ru','b@test.ru','a@test.ru','c@test.ru','b@test.ru'];
const noDuplicate = emails.filter((email, index) => {
    return index === emails.indexOf(email)
})
console.log(`Task 8: ${noDuplicate}`)
/*
Задача 9. Объединение очередей задач (spread ... или .concat)
Есть две очереди запросов: const highPriority = ['pay_1', 'pay_2']; и const lowPriority = ['email_1', 'log_1'];.
Создай общий массив allTasks, где сначала идут срочные задачи, затем 'system_check', а в конце — задачи с низким приоритетом.
 */
const highPriority = ['pay_1','pay_2'];
const lowPriority =['email_1','log_1'];
const newArray = [...highPriority,'system_check',...lowPriority]
console.log(`Task 9: ${newArray}`)
/*
Задача 10. Склейка параметров запроса (.join)
Дан массив фильтров: const filters = ['category=books', 'sort=price', 'inStock=true'];.
Собери из них одну строку для URL, соединив элементы через символ & (должно получиться 'category=books&sort=price&inStock=true').
*/
const filters = ['category=books','sort=price','inStock=true']
const sortNewString = filters.join('&')
console.log(`Task 10: ${sortNewString}`);
/*
Задача 11. Расчёт выручки с учётом налога (.filter + .map + .reduce)
Дан массив транзакций (отрицательные числа — это возвраты):
const transactions = [1000, -200, 500, 3000, -150, 800];.
1. Отфильтруй только успешные оплаты (больше 0).
2. Вычти из каждой оплаты налог 6% (умножь на 0.94).
3. Посчитай итоговую чистую выручку одной суммой.
*/
const transactions = [1000, -200, 500, 3000, -150, 800];
const sortTransactions = transactions.filter((sum)=> sum > 0).map(sum => sum *0.94).reduce((acc,sum)=> acc + sum,0);
console.log(`Task 11: ${sortTransactions} руб.`)
/*
    Задача 12. Нормализация списка логинов (.map + .filter)
Пользователи при регистрации ввели логины с лишними пробелами и в разном регистре:
    const rawLogins = ['  Admin ', 'user1', '  ', ' Moderator_99', 'test  '];.
1. Убери пробелы по краям у каждого логина (.trim()) и приведи всё к нижнему регистру (.toLowerCase()).
2. Удали пустые строки, которые могли остаться после очистки пробелов.
3. Отфильтруй логин 'admin', чтобы его нельзя было занять.
*/
const rawLogins = ['  Admin ', 'user1', '  ', ' Moderator_99', 'test  '];
const newSortRawLogins = rawLogins.map((rawLogins) => rawLogins.trim().toLowerCase()).filter((rawLogins) => rawLogins.length > 0 && rawLogins !== 'admin')
console.log(`Task 12: ${newSortRawLogins}`)
/*
Задача 13. Подсчёт статистики оценок через .reduce()
Дан массив оценок сервиса от пользователей: const ratings = [5, 4, 5, 3, 5, 4, 2, 5];.
С помощью .reduce() посчитай, сколько раз пользователи поставили пятёрку (5). (Подсказка: в аккумуляторе acc храни счётчик пятёрок, начиная с 0).
*/
const ratings = [5,4,5,3,5,4,2,5];
const sortRatings = ratings.reduce((acc,a) => a === 5 ? acc + 1 : acc,0 )
console.log(`Task 13: ${sortRatings}`)
/*
Задача 14. Поиск самого длинного названия товара (.reduce)
Дан массив названий: const products = ['Мышь', 'Клавиатура механическая', 'Монитор', 'Коврик для мыши'];.
С помощью .reduce() найди и верни строку с самым длинным названием.
*/
const products = ['Мышь', 'Клавиатура механическая', 'Монитор', 'Коврик для мыши'];
const longWord = products.reduce((acc,a) => a.length > acc.length ? a : acc)
console.log(`Task 14: ${longWord}`)
/*
Задача 15. Апгрейд твоей задачи про библиотеку (без while!)
Условие из твоего файла №2, но теперь решаем только методами массивов:
Дан массив просрочек по книгам: const delays = [21, 2, 35, 12, 0];.
Параметры читателя: const isPremium = true; (первые 5 дней просрочки прощаются), ставка штрафа за день — 10 руб., штраф за утерю (если просрочка больше 30 дней) — 150 руб.
С помощью цепочки .map() и .reduce() посчитай общую сумму штрафа по всем книгам сразу.
*/

const delays = [21,2,35,12,0];
const isPremium = true;
const penaltyOneDay = 10;
const penaltyLostBook = 150;

const totalSum = delays
    .map((delays) => {
        if (isPremium && delays <=5) return 0;
        if (delays > 30) return penaltyLostBook;
        return  delays * penaltyOneDay;
    })
    .reduce((acc,a) => acc + a,0)
console.log(`Task 15: ${totalSum}`)
