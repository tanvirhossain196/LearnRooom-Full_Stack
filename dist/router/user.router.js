"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
// import all the modules and packages 
const express = __importStar(require("express"));
const passport_1 = __importDefault(require("passport"));
const user_controller_1 = require("../controller/user.controller");
// main code 
let userRoute = express.Router();
exports.userRoute = userRoute;
// routing 
userRoute.get("/student", user_controller_1.getStudent);
userRoute.get("/studentProfile", user_controller_1.getProfile);
userRoute.get("/student-archive", user_controller_1.getStudentArchive);
userRoute.get("/student-settings", user_controller_1.getStudentSettings);
userRoute.get("/student-help", user_controller_1.getStudentHelp);
userRoute.get("/teacher", user_controller_1.getTeacher);
userRoute.get("/teacherProfile", user_controller_1.getTeacherProfile);
userRoute.get("/teacherSettings", user_controller_1.getTeacherSettings);
userRoute.get("/teacherStream", user_controller_1.getTeacherStream);
userRoute.get("/teacherArchive", user_controller_1.getTeacherArchive);
userRoute.get("/admin", user_controller_1.getAdmin);
userRoute.get("/assignment", user_controller_1.getAssignment);
userRoute.get("/classwork", user_controller_1.getClasswork);
userRoute.get("/help", user_controller_1.getHelp);
userRoute.get("/logout", user_controller_1.getLogout);
userRoute.route("/register")
    .get(user_controller_1.getRegister)
    .post(user_controller_1.postRegister);
// Updated login route to handle role-based redirection
userRoute.post("/login", (req, res, next) => {
    passport_1.default.authenticate("local", (err, user, info) => {
        if (err)
            return next(err);
        if (!user) {
            // Authentication failed - redirect to index with error message
            return res.redirect("/?error=" + encodeURIComponent("Invalid email or password"));
        }
        req.logIn(user, (err) => {
            if (err)
                return next(err);
            // Role-based redirection based on user's stored role
            if (user.role === "student") {
                return res.redirect("/student");
            }
            else if (user.role === "teacher") {
                return res.redirect("/teacher");
            }
            else if (user.role === "admin") {
                return res.redirect("/admin");
            }
            else {
                return res.redirect("/?error=" + encodeURIComponent("Invalid user role"));
            }
        });
    })(req, res, next);
});
userRoute.get("/course", user_controller_1.getCourse);
userRoute.post("/profile", user_controller_1.postProfile);
userRoute.post("/course", user_controller_1.postCourse);
userRoute.get("/course/id/:x", user_controller_1.getSingleCourse);
