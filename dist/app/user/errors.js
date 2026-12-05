"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAlreadyVerified = exports.userNotExist = exports.userAlreadyExist = void 0;
const error_1 = require("../../lib/error/error");
exports.userAlreadyExist = new error_1.AppError('User already exists', 409);
exports.userNotExist = new error_1.AppError('User not exist', 404);
exports.userAlreadyVerified = new error_1.AppError('You already verified', 400);
