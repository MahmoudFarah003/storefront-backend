"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const productHandler_1 = require("../handlers/productHandler");
const router = express_1.default.Router();
router.get('/products', productHandler_1.getProducts);
router.get('/products/:id', productHandler_1.getProduct);
router.post('/products', productHandler_1.createProduct); // 
exports.default = router;
