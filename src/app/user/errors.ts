import {AppError} from "../../lib/error/error";

export const userAlreadyExist = new AppError('User already exists', 409);

export const userNotExist = new AppError('User not exist', 404);

export const userAlreadyVerified = new AppError('You already verified', 400);