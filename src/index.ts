// Import All The Modules , Packages And Objects : 

import { myServer } from "./app";

import * as dotenv from "dotenv" ;
import chalk from "chalk" ;
import { connectDB } from "./config/database.config";

dotenv.config() ;

let PORT: number | string = process.env.PORT  || 5000 ;

let design:chalk.Chalk = chalk.bgRed.bold.italic ;

//Listen The Server : 

myServer.listen(PORT , async function():Promise<void>{

    console.log(design(`StudyRoom Server Is Running @ https://localhost:${PORT} ...`)) ;

    await connectDB() ;

}) ;
