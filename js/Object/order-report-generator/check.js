import {orders} from "./orders.js";
import {generateReport} from "./report.js";
import assert from 'node:assert/strict';

const copyOrders = structuredClone(orders);

const report = generateReport(orders);
assert.deepStrictEqual(orders, copyOrders);
console.log("Исходные данные не изменены.");
console.log(report);