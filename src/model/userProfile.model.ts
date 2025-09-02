// import all the modules and packages

import * as mongoose from "mongoose" ;

interface I_UserProfile extends mongoose.Document 
{ email : string , 
    name : string , 
    phone : string , 
    dob : string , 
    address : string , 
    about : string 
} 

let userProfileSchema = new mongoose.Schema <I_UserProfile> ({
    email: {
        type: String,
        required: [true, "Email should be required"],
    },
    name: {
        type: String,
        required: [true, "Name should be required"],
    },
    phone: {
        type: String,
        required: [true, "Phone should be required"],
    },
    dob: {
        type: String,
        required: [true, "Date of Birth should be required"],
    },
    address: {
        type: String,
        required: [true, "Address should be required"],
    },
    about: {
        type: String,
        required: false,
    },
});

let userProfileCollection : mongoose.Model<I_UserProfile> = mongoose.model <I_UserProfile> ("user-profile" , userProfileSchema) ;


// export code 

export {I_UserProfile , userProfileCollection}