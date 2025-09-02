// import all the modules and packages

import * as mongoose from "mongoose" ;

// main code 

interface I_Course extends mongoose.Document 
{ 
    name : string , 
    section : number , 
    subject : string , 
    room : number , 
    join_code : string , 
} 

let courseSchema = new mongoose.Schema <I_Course> ({
    name : {
        type : String ,
        required : [true , "Course name should be required"]
    } , 
    section : {
        type : Number ,
        required : [true , "Section number is required"]
    } , 
    subject : {
        type : String ,
        required : [true , "Subject name is required"]
    } , 
    room : {
        type : Number ,
        required : [true  , "Room number is required"]
    } , 
    join_code : {
        type : String ,
        required : [true , "Join Code is required"]
    } 
});

let courseCollection : mongoose.Model<I_Course> = mongoose.model <I_Course> ("course" , courseSchema) ;


// export code 

export {I_Course , courseCollection}