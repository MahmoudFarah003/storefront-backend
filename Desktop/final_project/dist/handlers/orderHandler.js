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
exports.getUserCurrentOrders = exports.addProductToOrder = exports.getOrder = exports.getOrders = exports.createOrder = void 0;
const order_1 = require("../models/order");
const orderModel = new order_1.OrderModel();
const createOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield orderModel.create(req.body);
    res.json(order);
});
exports.createOrder = createOrder;
const getOrders = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orders = yield orderModel.index();
    res.json(orders);
});
exports.getOrders = getOrders;
const getOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield orderModel.show(req.params.id);
    res.json(order);
});
exports.getOrder = getOrder;
const addProductToOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const quantity = req.body.quantity;
    const order_id = req.params.id;
    const product_id = req.body.product_id;
    const added = yield orderModel.addProduct(quantity, order_id, product_id);
    res.json(added);
});
exports.addProductToOrder = addProductToOrder;
const getUserCurrentOrders = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user_id = req.params.user_id;
    const orders = yield orderModel.getUserCurrentOrders(user_id);
    res.json(orders);
});
exports.getUserCurrentOrders = getUserCurrentOrders;
