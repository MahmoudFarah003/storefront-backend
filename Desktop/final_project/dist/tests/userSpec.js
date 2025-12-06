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
const user_1 = require("../models/user");
const userModel = new user_1.UserModel();
describe('User Model Test', () => {
    it('should create a user', () => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield userModel.create({
            first_name: 'test',
            last_name: 'user',
            password: '12345'
        });
        expect(user.first_name).toBe('test');
    }));
    it('should return list of users', () => __awaiter(void 0, void 0, void 0, function* () {
        const users = yield userModel.index();
        expect(users.length).toBeGreaterThan(0);
    }));
});
