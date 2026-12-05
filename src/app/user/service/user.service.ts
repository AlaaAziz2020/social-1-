import * as fs from "node:fs";
import { ICloudProvider } from "../../pkg/cloud/cloud.interface";
import { s3CloudProvider } from "../../../lib/cloud/init";
import userRepository from "../repository/user.repository";
import { AppError } from "../../../lib/error/error";

class UserService {
    private readonly cloudProvider: ICloudProvider = s3CloudProvider;
    private readonly userRepository = userRepository;

    uploadProfilePicture = async (file: Express.Multer.File, userId: string): Promise<void> => {
      file.buffer = fs.readFileSync(file.path);
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}`);
        await this.userRepository.update({ _id: userId }, { profilePicturePath: key });
    }
deleteProfilePicture = async (userId: string): Promise<void> => {
    const user = await userRepository.getOne({ _id: userId });

    if (!user?.profilePicturePath) {
        throw new AppError('Profile Pic not found', 404);
    }

    await this.cloudProvider.deleteFile(user?.profilePicturePath);
    await this.userRepository.update({_id:userId},{$unset:{profilePicturePath:''}})
}
}

export default new UserService();