// import all the modules and packages 
import * as mongoose from "mongoose" ;

// main code 

interface I_CourseDetails
{
    name : string ,
    section : number
}

interface I_JoinedClass extends mongoose.Document
{

    email : String ,
    courses :  I_CourseDetails []

}


let joinedClassSchema  = new mongoose.Schema <I_JoinedClass> ({

    email : {
        type : String ,
        required : [true , "Email should be required"]
    } ,
    courses: {
        type: [
            {
                name: {
                    type: String,
                    required: [true, "Course name is required"],
                },
                section: {
                    type: Number,
                    required: [true, "Section is required"],
                },
            }
        ],
        default: []
    }

}) ;

let joinedClassCollection : mongoose.Model<I_JoinedClass> = mongoose.model <I_JoinedClass> ("joined-class" , joinedClassSchema) ;

// exports code 

export {joinedClassCollection , I_JoinedClass}

