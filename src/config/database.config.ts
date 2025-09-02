// Import all the modules and packages 
import * as mongoose from "mongoose" ;
import * as dotenv from "dotenv" ;

dotenv.config() ;

// main code 

async function connectDB():Promise<void>
{

    try
    {

        let DB_LINK:string | undefined = process.env.DB_LINK ;

        if(DB_LINK !== undefined)
        {
            await mongoose.connect(DB_LINK) ;

            console.log(`Database Is Connected ✅`) ;
        }
        else
        {
            throw new Error("Find error to connect the database ❌") ;
        }

    }
    catch(err:any)
    {
        console.log(err.message) ;
        process.exit(1) ;
    }

}

// exports code 
export {connectDB}