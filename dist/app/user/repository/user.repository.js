"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const user_model_1 = require("../model/user.model");
const abstract_repository_1 = require("../../../lib/db/abstract.repository");
// T >> IUser
// model >> User
class UserRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(user_model_1.User);
    }
    async findByEmail(email) {
        return user_model_1.User.findOne({ email: email }); // doc & IUser
    }
    async updateUserByEmail(email, data) {
        return user_model_1.User.findOneAndUpdate({ email: email }, data, { new: true });
    }
}
exports.UserRepository = UserRepository;
// singleton
exports.default = new UserRepository();
