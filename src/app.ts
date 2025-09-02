// import All The Modules , Packages And Objects : 

import express from "express" ;
import {Application , Request , Response , NextFunction} from "express" ;

import * as https from "https" ;
import * as fs from "fs" ;
import morgan from "morgan" ;
import cors from "cors"
import * as path from "path"
import * as ejs from "ejs" ;
import dotenv from "dotenv" ;
dotenv.config() ;

import passport from "passport" ;
import  session from "express-session"
import mongoStore from "connect-mongo";

import  "./authentication/passport.auth" ;
import { swaggerUi , swaggerSpec } from "./swagger/swagger";
import { userRoute } from "./router/user.router";

//Creating Server : 

let app:Application = express() ;
let myServer = https.createServer({

    key : fs.readFileSync(path.join(__dirname ,"SSL" , "key.pem")) ,
    cert : fs.readFileSync(path.join(__dirname , "SSL" , "cert.pem"))  

} , app) ;

// Connect With Server : 

app.use(express.urlencoded({extended:false})) ;
app.use(express.json()) ;
app.use(express.static(path.join(__dirname, ".." , "src" , "public"))); 

// console.log(path.join(__dirname , ".." , "public")) ;

app.set("view engine" , "ejs") ; 
app.set("views" , path.join(__dirname , ".." , "src" ,"views"));

app.use(morgan("dev")) ;
app.use(cors()) ;

// configure the passport

app.set("trust proxy" , 1) ;
app.use(session({
    secret : "keyboard cat" ,
    resave : false ,
    saveUninitialized : true ,
    store : mongoStore.create({
        mongoUrl : process.env.DB_LINK , 
        collectionName : "cookies" 
    })
})) ;

app.use(passport.initialize()) ;
app.use(passport.session()) ;

app.use(userRoute) ;

// Request-Response-Cycle : 

app.get("/" , function(req:Request , res:Response):void{

    if(req.isAuthenticated())
    {
        res.render("student") ;
    }
    else
    {
        res.render("index") ;
    }

});

// configure the swagger 

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec)) ;

// handle the router error 

app.use(function(req:Request , res:Response , next:NextFunction):void{

    res.status(404).json({

        status : 404 ,
        data : "No Page Found !"

    }) ;

}) ;

// Handle The Server Error 

app.use(function(err:any , req:Request , res:Response , next:NextFunction):void{

    res.status(500).json({

        status : 500 ,
        data : "Find Server Error !" ,
        error : err.message 

    });

});

// Exports Code :

export {myServer} 
