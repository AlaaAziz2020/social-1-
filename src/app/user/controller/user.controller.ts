import { NextFunction, Request, Response } from "express";
import userService from "../service/user.service";

class UserController {
    private readonly userService = userService;

    uploadProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log({ file: req.file });
            await this.userService.uploadProfilePicture(req.file as Express.Multer.File,'6b134518db51227bd3591d9f');
            res.json({ message: "profile picture uploaded", success: true });
        } catch (error) {
            next(error);
        }
    }
 deleteProfilePic = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log(req.user?.id);
        await this.userService.deleteProfilePicture('6b134518db51227bd3591d9f');
        res.json({message: "profile picture deleted", success: true});
    } catch (error) {
        next(error);
    }
}
}

export default new UserController();