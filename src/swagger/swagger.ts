import  swaggerJsDoc from "swagger-jsdoc" ;
import * as swaggerUi from "swagger-ui-express" ;

let options = {

    definition : {

        openapi : "3.0.0" ,
        info : {
            
            title : "StudyRoom" ,
            version : "1.0.0" ,
            description : "This project is a Classroom Management System built with (MongoDB, Express.js, html, Node.js) and TypeScript. It works similarly to Google Classroom, where teachers can create classes, share assignments, and manage students. Students can join classes, submit assignments, and interact with teachers."

        } ,
        servers : [

            {
                url : "https://localhost/3000/"
            }

        ]

    } ,
    apis: ["./src/**/*.ts", "./dist/**/*.js"]

}

let swaggerSpec = swaggerJsDoc(options) ;


// exports code 

export {swaggerUi , swaggerSpec}