// import all modules and packages
import  passport from "passport" ;
import  bcrypt from "bcrypt" ;
import { Strategy as LocalStrategy } from "passport-local";

import { I_UserLogin , userLoginCollection } from "../model/userLogin.model";

// main code 

passport.use(new LocalStrategy( {usernameField : "email"} , async function(email:string , password:string , done){

    try
    {
        let user = await userLoginCollection.findOne({email : email}) ;


        if(!user)
        {
            return done(null , false , {message : "No user found !"}) ;
        }
        else
        {

            let isMatched = await bcrypt.compare(password , user.password) ;

            if(isMatched)
            {
                return done(null , user) ;
            }
            else
            {
                return done(null , false , {message : "Password is incorrect !"}) ;
            }

        }
    }
    catch(err)
    {
        return done(err) ;
    }

})) ;


passport.serializeUser(function(user:any,done){

    done(null , user._id) ;

}) ;

passport.deserializeUser(async function(id: string, done) {
    try {
        let user = await userLoginCollection.findById(id);
        return done(null, user);
    } catch (err) {
        return done(err);
    }
});

