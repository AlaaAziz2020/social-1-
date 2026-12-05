import {User, UserDocument} from "../model/user.model";
import {AbstractRepository} from "../../../lib/db/abstract.repository";
import {IUser} from "../interface/user.interface";

// T >> IUser
// model >> User

export class UserRepository extends AbstractRepository<IUser> {

    constructor() {
        super(User);
    }

    async findByEmail(email: string): Promise<UserDocument | null> {
        return User.findOne({email: email}); // doc & IUser
    }

    async updateUserByEmail(email: string, data: Partial<IUser>) {
        return User.findOneAndUpdate(
            {email: email},
            data,
            {new: true}
        );
    }

}

// singleton

export default new UserRepository();