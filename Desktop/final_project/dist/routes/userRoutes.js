"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userHandler_1 = require("../handlers/userHandler");
const router = express_1.default.Router();
router.post('/users', userHandler_1.createUser);
router.get('/users', userHandler_1.indexUsers);
router.get('/users/:id', userHandler_1.showUser);
router.post('/users/authenticate', userHandler_1.authenticateUser);
exports.default = router;
