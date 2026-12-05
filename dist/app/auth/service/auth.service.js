"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
// import {userAlreadyExist, userNotExist, userAlreadyVerified} from "../../user/errors";
const user_repository_1 = __importDefault(require("../../user/repository/user.repository"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../../lib/config/env");
const enum_1 = require("../enum");
const otp_1 = require("../../../lib/utils/otp");
const utils_1 = require("../utils");
const init_1 = require("../../../lib/cache/init");
const time_1 = require("../../pkg/utils/time");
const init_2 = require("../../../lib/email/init");
const errors_1 = require("../errors");
const errors_2 = require("../../user/errors");
const error_1 = require("../../../lib/error/error");
const google_auth_1 = require("../../../lib/utils/google-auth");
// import {otpExpired, invalidCode} from "../errors";
// dto/index.ts >> ./dto
class AuthService {
    twoStepVerificationKey = '2-step-verification:';
    sendOtpKey = 'otp:';
    userRepository = user_repository_1.default;
    mailProvider;
    constructor() {
        this.mailProvider = init_2.nodemailerProvider;
    }
    register = async (registerDto) => {
        // const x = 10;
        // x = 12;// throw Error('Assignment to constant variable');
        // 1. check user existence
        const userExist = await this.userRepository.findByEmail(registerDto.email);
        // 2. if yes, throw an error
        if (userExist)
            throw errors_2.userAlreadyExist;
        // 3. prepare data [hash-password]
        registerDto.password = await (0, utils_1.hashPassword)(registerDto.password);
        // 4. save user into DB -> isVerified: false
        const createdUser = await this.userRepository.create(registerDto);
        // 5. generate and save otp into DB
        const code = (0, otp_1.generateOTPCode)();
        // logger.info(code);
        // await otpRepository.createOTP({
        //     code: code,
        //     email: userData.email,
        //     expiresAt: new Date(Date.now() + toMs(5, 'minutes')),
        // });
        await init_1.cacheProvider.set(`${this.sendOtpKey}${createdUser._id.toString()}`, code, (0, time_1.toSeconds)(3, 'minutes'));
        // 6. send email verification OTP
        await this.mailProvider.send(registerDto.email, 'verification code', `<h1>Your verification code is ${code}</h1>`);
        return createdUser;
    };
    verifyAccount = async (verifyAccountDto) => {
        // 1. check user existence
        const user = await this.userRepository.findByEmail(verifyAccountDto.email);
        // 1.1 if you don't exist >> error "User not exist."
        if (!user)
            throw errors_2.userNotExist;
        // 1.2 if isVerified = true >> error "You already verified"
        if (user.isVerified === true)
            throw errors_2.userAlreadyVerified;
        // 2. check otp validation
        // const otp = await otpRepository.getOtpByEmail(email);
        const cacheCode = await init_1.cacheProvider.get(`${this.sendOtpKey}${user._id.toString()}`);
        // 2.1 not exist into DB >> error >> "otp expired" >> resend otp
        if (!cacheCode)
            throw errors_1.otpExpired;
        // 2.2 otp stored into DB >> code not equal code stored
        if (cacheCode !== verifyAccountDto.code)
            throw errors_1.invalidCode;
        // 3. switch your isVerified to true [update user]
        const updatedUser = await this.userRepository.update({ email: verifyAccountDto.email }, { isVerified: true });
        // 4. delete otp from DB
        // await otpRepository.deleteOTPsByEmail(email);
        await init_1.cacheProvider.del(`${this.sendOtpKey}${user._id.toString()}`);
        return updatedUser;
    };
    login = async (loginDto) => {
        // check into cache
        const cachedAttempt = await init_1.cacheProvider.get(`${loginDto.email}:login`);
        if (cachedAttempt === '0')
            throw new error_1.AppError('you reach max tries', 429);
        // 1. check user existence
        const user = await this.userRepository.findByEmail(loginDto.email);
        // 1.1 not exist
        if (!user)
            throw errors_2.userNotExist;
        // 1.2 not verified
        if (user['isVerified'] === false)
            throw errors_1.userNotVerified;
        // 2. compare password
        const match = await (0, utils_1.comparePassword)(loginDto.password, user['password']);
        if (!match)
            throw errors_1.invalidPassword;
        // 3. generate access Token
        const accessToken = (0, utils_1.generateAccessToken)({
            id: user._id,
            name: user.userName
        });
        const refreshToken = (0, utils_1.generateRefreshToken)({
            id: user._id,
            name: user.userName
        });
        const ttlRemaining = await init_1.cacheProvider.ttl(`${loginDto.email}:login`);
        const attempts = cachedAttempt ?? 5;
        const ttl = ttlRemaining === -2
            ? (0, time_1.toSeconds)(3, 'minutes')
            : ttlRemaining;
        await init_1.cacheProvider.set(`${loginDto.email}:login`, String(Number(attempts) - 1), ttl);
        return {
            accessToken, refreshToken
        };
    };
    sendOtp = async (sendOtpDto) => {
        // 1. check user existence
        const user = await this.userRepository.findByEmail(sendOtpDto.email);
        if (!user)
            throw errors_2.userNotExist;
        // 2. delete all old OTPs
        // await otpRepository.deleteOTPsByEmail(email);
        // 3. generate OTP and save it into DB
        const code = (0, otp_1.generateOTPCode)();
        // await otpRepository.createOTP({
        //     code: code,
        //     email: email,
        //     expiresAt: Date.now() + toMs(3, 'minutes')
        // });
        await init_1.cacheProvider.set(`${this.sendOtpKey}${user._id.toString()}`, code, (0, time_1.toSeconds)(3, 'minutes'));
        // 4. send otp email
        await this.mailProvider.send(sendOtpDto.email, 'new otp', `<p>your new otp is ${code}</p>`);
    };
    // async resetPassword(email: string, code: string, newPassword: string) {
    //     // get user data
    //     const user = await this.userRepository.findByEmail(email);
    //     if (!user) throw userNotExist;
    //     // 1. verify otp code
    //     // const otp = await otpRepository.getOtpByEmail(email);
    //     const otp = await cacheProvider.get(
    //         `${this.sendOtpKey}${user._id.toString()}`
    //     );
    //     if (!otp) throw otpExpired;
    //     if (otp !== code) throw invalidCode;
    //     // 2. hashPassword
    //     const hashedPassword = await hashPassword(newPassword);
    //     // 3. update user password
    //     await this.userRepository.update(
    //         {email: email},
    //         {password: hashedPassword}
    //     );
    //     // 4. delete otp
    //     // await otpRepository.deleteOTPsByEmail(email);
    //     await cacheProvider.del(
    //         `${this.sendOtpKey}${user._id.toString()}`
    //     );
    // }
    loginWithGoogle = async (idToken) => {
        // 1. verify idToken
        const payload = await (0, google_auth_1.verifyGoogleToken)(idToken);
        if (!payload)
            throw new error_1.AppError('no payload provided', 400);
        // 2. check user exists
        const user = await this.userRepository.findByEmail(payload.email);
        // 3. if exists >> generate token
        if (user) {
            return (0, utils_1.generateAccessToken)({
                id: user._id,
                name: user.userName
            });
        }
        // 4. if not exist create user >> generate Token
        const createdUser = await this.userRepository.create({
            // _id: payload.id,
            userName: payload.name,
            email: payload.email,
            provider: enum_1.Provider.GOOGLE,
            isVerified: true
        });
        return (0, utils_1.generateAccessToken)({
            id: createdUser._id,
            name: createdUser.userName
        });
    };
    refreshTokenFn = async (token) => {
        // validate refresh-token
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.jwt.refreshSecret);
        // generate access-token
        const accessToken = (0, utils_1.generateAccessToken)({
            sub: payload.sub,
            userName: payload.userName
        });
        // generate refresh token
        const refreshToken = (0, utils_1.generateRefreshToken)({
            sub: payload.sub,
            userName: payload.userName
        });
        return {
            accessToken, refreshToken
        };
    };
}
exports.AuthService = AuthService;
// singleton
exports.default = new AuthService();
