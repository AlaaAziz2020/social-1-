"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    isOperational;
    // public statusCode:number;
    // public isOperational:number;
    constructor(message, statusCode, isOperational = true) {
        super(message); // this.message = message;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
