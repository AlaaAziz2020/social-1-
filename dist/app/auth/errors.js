"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userNotVerified = exports.invalidPassword = exports.invalidCode = exports.otpExpired = void 0;
const error_1 = require("../../lib/error/error");
exports.otpExpired = new error_1.AppError('OTP expired', 400);
exports.invalidCode = new error_1.AppError('Invalid OTP code', 400);
exports.invalidPassword = new error_1.AppError('Invalid password', 401);
exports.userNotVerified = new error_1.AppError('User not verified', 403);
