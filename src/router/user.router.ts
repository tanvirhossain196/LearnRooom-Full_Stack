// import all the modules and packages 
import * as express from "express" ;
import passport from "passport";

import { getAdmin, getAssignment, getClasswork, getCourse, getHelp, getLogout, getProfile, getRegister, getSingleCourse, getStudent, getStudentArchive, getStudentHelp, getStudentSettings, getTeacher, getTeacherArchive, getTeacherProfile, getTeacherSettings, getTeacherStream, postCourse, postLogin, postProfile, postRegister } from "../controller/user.controller";

// main code 

let userRoute:express.Router = express.Router() ;

// routing 
userRoute.get("/student" , getStudent) ;
userRoute.get("/studentProfile" , getProfile) ;
userRoute.get("/student-archive" , getStudentArchive) ;
userRoute.get("/student-settings" , getStudentSettings) ;
userRoute.get("/student-help" , getStudentHelp) ;

userRoute.get("/teacher" , getTeacher) ;
userRoute.get("/teacherProfile" , getTeacherProfile) ;
userRoute.get("/teacherSettings" , getTeacherSettings) ;
userRoute.get("/teacherStream" , getTeacherStream) ;
userRoute.get("/teacherArchive" , getTeacherArchive) ;

userRoute.get("/admin" , getAdmin) ;

userRoute.get("/assignment" , getAssignment) ;
userRoute.get("/classwork" , getClasswork) ;
userRoute.get("/help" , getHelp) ;

userRoute.get("/logout" , getLogout) ;

userRoute.route("/register")
    .get(getRegister)
    .post(postRegister); 

// Updated login route to handle role-based redirection
userRoute.post("/login", (req, res, next) => {
    passport.authenticate("local", (err:any, user:any, info:any) => {
        if (err) return next(err);
        if (!user) {
            // Authentication failed - redirect to index with error message
            return res.redirect("/?error=" + encodeURIComponent("Invalid email or password"));
        }

        req.logIn(user, (err) => {
            if (err) return next(err);

            // Role-based redirection based on user's stored role
            if (user.role === "student") {
                return res.redirect("/student");
            } else if (user.role === "teacher") {
                return res.redirect("/teacher");
            } else if (user.role === "admin") {
                return res.redirect("/admin");
            } else {
                return res.redirect("/?error=" + encodeURIComponent("Invalid user role"));
            }
        });
    })(req, res, next);
});

userRoute.get("/course" , getCourse) ;
userRoute.post("/profile" , postProfile) ;
userRoute.post("/course" , postCourse) ;

userRoute.get("/course/id/:x" ,getSingleCourse) ;

// exports code 
export {userRoute}