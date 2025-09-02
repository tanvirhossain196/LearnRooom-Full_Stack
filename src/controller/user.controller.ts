    // import all the modules and packages
    import { Request, Response, NextFunction } from "express";
    import mongoose from "mongoose";
    import bcrypt from "bcrypt";

    import { userLoginCollection } from "../model/userLogin.model";
    import { userProfileCollection } from "../model/userProfile.model";
    import { courseCollection } from "../model/course.model";

    // main code

    let postLogin = function (req: Request, res: Response): void {
    try {
        res.status(201).json({
        status: 201,
        data: {
            email: req.body.email,
            password: req.body.password,
        },
        });
    } catch (err: any) {
        res.status(400).json({
        status: 400,
        data: "Find error to post login",
        error: err.message,
        });
    }
    };

    let postProfile = async function (req: Request, res: Response): Promise<void> {
    try {
        // let {email,name,phone,dob,address,about} = req.body ;

        let userProfile = new userProfileCollection(req.body);
        await userProfile.save();

        res.status(201).json({
        status: 201,
        data: userProfile,
        });
    } catch (err: any) {
        res.status(400).json({
        status: 400,
        data: "Find error to post profile",
        error: err.message,
        });
    }
    };

    let postCourse = async function (req: Request, res: Response): Promise<void> {
    try {
        let course = new courseCollection(req.body);
        await course.save();

        res.status(201).json({
        status: 201,
        data: course,
        });
    } catch (err: any) {
        res.status(400).json({
        status: 400,
        data: "Find error to post course",
        error: err.message,
        });
    }
    };

    let postRegister = async function (req: Request, res: Response): Promise<void> {
    try {
        let { password, email, role } = req.body;

        // Check if user already exists
        let existingUser = await userLoginCollection.findOne({ email: email });
        if (existingUser) {
        return res
            .status(400)
            .redirect(
            "/register?error=" +
                encodeURIComponent("User already exists with this email")
            );
        }

        let saltRounds = 10;
        let hash = await bcrypt.hash(password, saltRounds);

        let user: {
        password: string;
        email: string;
        role: string;
        } = {
        email,
        password: hash,
        role,
        };

        let newUser = new userLoginCollection(user);
        await newUser.save();

        res
        .status(201)
        .redirect(
            "/?success=" +
            encodeURIComponent(
                "Registration successful! Please login with your credentials."
            )
        );
    } catch (err: any) {
        res
        .status(400)
        .redirect(
            "/register?error=" +
            encodeURIComponent("Registration failed. Please try again.")
        );
    }
    };

    let getStudent = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        // Pass user data to the view
        const user = req.user as any;
        res.status(200).render("student", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getAdmin = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        // Pass user data to the view
        const user = req.user as any;
        res.status(200).render("admin", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getAssignment = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("assignment-page", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getClasswork = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("classwork", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getHelp = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("help", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getProfile = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("studentProfile", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getStudentArchive = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("studentArchive", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getStudentSettings = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("studentSettings", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getStudentHelp = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("studentHelp", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getRegister = function (req: Request, res: Response): void {
    res.status(200).render("registration");
    };

    let getLogout = function (
    req: Request,
    res: Response,
    next: NextFunction
    ): void {
    try {
        req.logout(function (error: any) {
        if (error) {
            return next();
        } else {
            res.redirect("/");
        }
        });
    } catch (err: any) {
        res.status(400).json({
        status: 400,
        data: "Find error to logout",
        });
    }
    };

    let getTeacher = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        // Pass user data to the teacher view
        const user = req.user as any;
        res.status(200).render("teacher", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getTeacherProfile = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("teacherProfile", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getTeacherArchive = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("teacherArchive", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getTeacherSettings = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("teacherSettings", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getTeacherStream = function (req: Request, res: Response): void {
    if (req.isAuthenticated()) {
        const user = req.user as any;
        res.status(200).render("teacherStream", {
        user: {
            email: user.email,
            role: user.role,
        },
        });
    } else {
        res.render("index");
    }
    };

    let getCourse = async function (req: Request, res: Response): Promise<void> {
    try {
        let allCourses = await courseCollection.find();

        res.status(200).json({
        status: 200,
        data: allCourses,
        });
    } catch (err: any) {
        res.status(400).json({
        status: 400,
        data: "Find error to get all courses",
        error: err.message,
        });
    }
    };


    let getSingleCourse = async function(req:Request , res:Response) : Promise<void> {

        let courseId = req.params.x ;
        let course = await courseCollection.findOne({_id : courseId}) ;

        res.status(200).json({

            status : 200 ,
            data : course 

        })

    }

    // exports code

    export {
    postLogin,
    postProfile,
    postCourse,
    postRegister,
    getStudent,
    getStudentArchive,
    getStudentSettings,
    getStudentHelp,
    getAdmin,
    getAssignment,
    getClasswork,
    getHelp,
    getProfile,
    getRegister,
    getLogout,
    getTeacher,
    getTeacherProfile,
    getTeacherSettings,
    getTeacherStream,
    getTeacherArchive,
    getCourse,
    getSingleCourse ,
    };

