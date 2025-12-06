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
exports.ProductModel = void 0;
const database_1 = require("../database");
class ProductModel {
    index() {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'SELECT * FROM products';
            const result = yield conn.query(sql);
            conn.release();
            return result.rows;
        });
    }
    show(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const conn = yield database_1.client.connect();
            const sql = 'SELECT * FROM products WHERE id=$1';
            const result = yield conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        });
    }
    create(p) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const conn = yield database_1.client.connect();
            const sql = 'INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING *';
            const result = yield conn.query(sql, [
                p.name,
                p.price,
                (_a = p.category) !== null && _a !== void 0 ? _a : null,
            ]);
            conn.release();
            return result.rows[0];
        });
    }
}
exports.ProductModel = ProductModel;
