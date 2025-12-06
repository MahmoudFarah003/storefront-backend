"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModel = void 0;
const database_1 = require("../database");
class OrderModel {
    index() {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'SELECT * FROM orders';
            const result = yield conn.query(sql);
            conn.release();
            return result.rows;
        });
    }
    show(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'SELECT * FROM orders WHERE id=$1';
            const result = yield conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        });
    }
    create(o) {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING *';
            const result = yield conn.query(sql, [o.user_id, o.status]);
            conn.release();
            return result.rows[0];
        });
    }
    addProduct(quantity, order_id, product_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'INSERT INTO order_products (quantity, order_id, product_id) VALUES ($1, $2, $3) RETURNING *';
            const result = yield conn.query(sql, [quantity, order_id, product_id]);
            conn.release();
            return result.rows[0];
        });
    }
    getUserCurrentOrders(user_id) {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = "SELECT * FROM orders WHERE user_id=$1 AND status='active'";
            const result = yield conn.query(sql, [user_id]);
            conn.release();
            return result.rows;
        });
    }
}
exports.OrderModel = OrderModel;
