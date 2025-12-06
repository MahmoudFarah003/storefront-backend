"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const orderHandler_1 = require("../handlers/orderHandler");
const router = express_1.default.Router();
router.post('/orders', orderHandler_1.createOrder);
router.get('/orders', orderHandler_1.getOrders);
router.get('/orders/:id', orderHandler_1.getOrder);
router.post('/orders/:id/products', orderHandler_1.addProductToOrder);
router.get('/users/:user_id/orders', orderHandler_1.getUserCurrentOrders);
exports.default = router;
