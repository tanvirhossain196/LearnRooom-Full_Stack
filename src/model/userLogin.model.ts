// import all the modules and packages

import * as mongoose from "mongoose" ;

// main code 

interface I_UserLogin extends mongoose.Document
{
    email : string ,
    password : string ,
    role : string ,
}

let userLoginSchema = new mongoose.Schema <I_UserLogin> ({

    email : {
        type : String ,
        required : [true , "Email should be required"]
    } ,
    password : {
        type : String ,
        required : [true , "Password should be required"]
    } ,
    role : {
        type : String ,
        required : [true , "Role should be required"]
    }

}) ;

let userLoginCollection : mongoose.Model<I_UserLogin> = mongoose.model<I_UserLogin>("user-login" , userLoginSchema) ;

// exports code 

export {I_UserLogin , userLoginCollection}