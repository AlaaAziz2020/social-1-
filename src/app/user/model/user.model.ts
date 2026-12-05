import {HydratedDocument, model, Schema} from "mongoose";
import { Gender, Provider } from "../../auth/enum";
import { IUser } from '../interface/user.interface';
import { string } from "zod";


// shape or contract User

export type UserDocument = HydratedDocument<IUser>;

const  schema = new Schema<IUser>({
    userName : {
        type: String,
         required:true,
          trim: true,
          minLength: 2 ,
          maxLength : 20
        } ,
        email : {
            type : String,
            required : true,
            trim : true,
            minLength: 3,
            toLowerCase: true
        },
        password : {
            type : String,
            required :function (this : any) : boolean {
                return this.provider === Provider.LOCAL;
            },
            trim: true,
        },
        provider : {
            type : Number,
            default: Provider.LOCAL,
            enum :Provider
        },
        gender : {
            type : Number,
            default: Gender.MAILE,
            enum: Gender
        },
        phoneNumber:{
            type: String,
            trim:true,
        },
        profilePicturePath: String,


});

export const User : any = model('User' , schema);