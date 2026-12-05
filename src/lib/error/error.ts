export class AppError extends Error {
    // public statusCode:number;
    // public isOperational:number;

    constructor(message:string,public statusCode: number,public isOperational:boolean = true) {
        super(message);// this.message = message;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Error.captureStackTrace(this, this.constructor);
    }
}



