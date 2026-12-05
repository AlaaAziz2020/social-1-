import {AppError} from "../../lib/error/error";

export const otpExpired = new AppError('OTP expired', 400);

export const invalidCode = new AppError('Invalid OTP code', 400);
export const invalidPassword = new AppError('Invalid password', 401);
export const userNotVerified = new AppError('User not verified', 403);