
import {NextFunction, Request, Response} from "express";
import authService, {AuthService} from "../service/auth.service";

class AuthController {
    private authService: AuthService = authService;

    constructor() {
    }

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await this.authService.register(req.body);
            res.status(201).json({message: 'User created successfully', success: true, data: user});
        } catch (error) {
            next(error);
        }
    }
       verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const updatedUser = await this.authService.verifyAccount(req.body);

            res.json({
                message: 'User Verified Successfully',
                success: true,
                data: updatedUser
            });
        } catch (error) {
            next(error);
        }
    }

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tokens = await this.authService.login(req.body);

            res.json({
                message: 'User Login Successfully',
                success: true,
                data: tokens
            });
        } catch (error) {
            next(error);
        }
    }

    sendOtp = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.authService.sendOtp(req.body.email);

            res.json({
                message: 'new otp sent,check user email',
                success: true
            });
        } catch (error) {
            next(error);
        }
    }
}
export default new AuthController();