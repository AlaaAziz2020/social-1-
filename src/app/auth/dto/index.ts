import { Gender, Provider } from "../enum";



// contracts
export interface RegiserDTO {
    userName : string;
    email : string ;
    password : string;
    provider:Provider;
    phoneNumber: string;
    gender : Gender;
}

export interface LoginDto{
    email : string;
    password: string;
}
export interface sendOtpDto {
    email : string;

}
export interface verifyAccountDto{
  email: string;
  code: string
}
