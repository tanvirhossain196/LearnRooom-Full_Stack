"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSingleCourse = exports.getCourse = exports.getTeacherArchive = exports.getTeacherStream = exports.getTeacherSettings = exports.getTeacherProfile = exports.getTeacher = exports.getLogout = exports.getRegister = exports.getProfile = exports.getHelp = exports.getClasswork = exports.getAssignment = exports.getAdmin = exports.getStudentHelp = exports.getStudentSettings = exports.getStudentArchive = exports.getStudent = exports.postRegister = exports.postCourse = exports.postProfile = exports.postLogin = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const userLogin_model_1 = require("../model/userLogin.model");
const userProfile_model_1 = require("../model/userProfile.model");
const course_model_1 = require("../model/course.model");
// main code
let postLogin = function (req, res) {
    try {
        res.status(201).json({
            status: 201,
            data: {
                email: req.body.email,
                password: req.body.password,
            },
        });
    }
    catch (err) {
        res.status(400).json({
            status: 400,
            data: "Find error to post login",
            error: err.message,
        });
    }
};
exports.postLogin = postLogin;
let postProfile = async function (req, res) {
    try {
        // let {email,name,phone,dob,address,about} = req.body ;
        let userProfile = new userProfile_model_1.userProfileCollection(req.body);
        await userProfile.save();
        res.status(201).json({
            status: 201,
            data: userProfile,
        });
    }
    catch (err) {
        res.status(400).json({
            status: 400,
            data: "Find error to post profile",
            error: err.message,
        });
    }
};
exports.postProfile = postProfile;
let postCourse = async function (req, res) {
    try {
        let course = new course_model_1.courseCollection(req.body);
        await course.save();
        res.status(201).json({
            status: 201,
            data: course,
        });
    }
    catch (err) {
        res.status(400).json({
            status: 400,
            data: "Find error to post course",
            error: err.message,
        });
    }
};
exports.postCourse = postCourse;
let postRegister = async function (req, res) {
    try {
        let { password, email, role } = req.body;
        // Check if user already exists
        let existingUser = await userLogin_model_1.userLoginCollection.findOne({ email: email });
        if (existingUser) {
            return res
                .status(400)
                .redirect("/register?error=" +
                encodeURIComponent("User already exists with this email"));
        }
        let saltRounds = 10;
        let hash = await bcrypt_1.default.hash(password, saltRounds);
        let user = {
            email,
            password: hash,
            role,
        };
        let newUser = new userLogin_model_1.userLoginCollection(user);
        await newUser.save();
        res
            .status(201)
            .redirect("/?success=" +
            encodeURIComponent("Registration successful! Please login with your credentials."));
    }
    catch (err) {
        res
            .status(400)
            .redirect("/register?error=" +
            encodeURIComponent("Registration failed. Please try again."));
    }
};
exports.postRegister = postRegister;
let getStudent = function (req, res) {
    if (req.isAuthenticated()) {
        // Pass user data to the view
        const user = req.user;
        res.status(200).render("student", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getStudent = getStudent;
let getAdmin = function (req, res) {
    if (req.isAuthenticated()) {
        // Pass user data to the view
        const user = req.user;
        res.status(200).render("admin", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getAdmin = getAdmin;
let getAssignment = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("assignment-page", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getAssignment = getAssignment;
let getClasswork = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("classwork", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getClasswork = getClasswork;
let getHelp = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("help", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getHelp = getHelp;
let getProfile = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("studentProfile", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getProfile = getProfile;
let getStudentArchive = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("studentArchive", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getStudentArchive = getStudentArchive;
let getStudentSettings = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("studentSettings", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getStudentSettings = getStudentSettings;
let getStudentHelp = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("studentHelp", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getStudentHelp = getStudentHelp;
let getRegister = function (req, res) {
    res.status(200).render("registration");
};
exports.getRegister = getRegister;
let getLogout = function (req, res, next) {
    try {
        req.logout(function (error) {
            if (error) {
                return next();
            }
            else {
                res.redirect("/");
            }
        });
    }
    catch (err) {
        res.status(400).json({
            status: 400,
            data: "Find error to logout",
        });
    }
};
exports.getLogout = getLogout;
let getTeacher = function (req, res) {
    if (req.isAuthenticated()) {
        // Pass user data to the teacher view
        const user = req.user;
        res.status(200).render("teacher", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getTeacher = getTeacher;
let getTeacherProfile = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("teacherProfile", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getTeacherProfile = getTeacherProfile;
let getTeacherArchive = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("teacherArchive", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getTeacherArchive = getTeacherArchive;
let getTeacherSettings = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("teacherSettings", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getTeacherSettings = getTeacherSettings;
let getTeacherStream = function (req, res) {
    if (req.isAuthenticated()) {
        const user = req.user;
        res.status(200).render("teacherStream", {
            user: {
                email: user.email,
                role: user.role,
            },
        });
    }
    else {
        res.render("index");
    }
};
exports.getTeacherStream = getTeacherStream;
let getCourse = async function (req, res) {
    try {
        let allCourses = await course_model_1.courseCollection.find();
        res.status(200).json({
            status: 200,
            data: allCourses,
        });
    }
    catch (err) {
        res.status(400).json({
            status: 400,
            data: "Find error to get all courses",
            error: err.message,
        });
    }
};
exports.getCourse = getCourse;
let getSingleCourse = async function (req, res) {
    let courseId = req.params.x;
    let course = await course_model_1.courseCollection.findOne({ _id: courseId });
    res.status(200).json({
        status: 200,
        data: course
    });
};
exports.getSingleCourse = getSingleCourse;
