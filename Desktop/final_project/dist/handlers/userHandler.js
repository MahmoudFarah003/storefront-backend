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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateUser = exports.showUser = exports.indexUsers = exports.createUser = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_1 = require("../models/user");
const userModel = new user_1.UserModel();
const createUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield userModel.create(req.body);
        const token = jsonwebtoken_1.default.sign({ user }, process.env.TOKEN_SECRET);
        res.json({ user, token });
    }
    catch (err) {
        res.status(400).json(err);
    }
});
exports.createUser = createUser;
const indexUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield userModel.index();
        res.json(users);
    }
    catch (err) {
        res.status(400).json(err);
    }
});
exports.indexUsers = indexUsers;
const showUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield userModel.show(req.params.id);
        res.json(user);
    }
    catch (err) {
        res.status(400).json(err);
    }
});
exports.showUser = showUser;
const authenticateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield userModel.authenticate(req.body.first_name, req.body.password);
        if (!user)
            return res.status(401).json('Invalid Credentials');
        const token = jsonwebtoken_1.default.sign({ user }, process.env.TOKEN_SECRET);
        res.json({ user, token });
    }
    catch (err) {
        res.status(400).json(err);
    }
});
exports.authenticateUser = authenticateUser;
