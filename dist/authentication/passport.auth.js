"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import all modules and packages
const passport_1 = __importDefault(require("passport"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const passport_local_1 = require("passport-local");
const userLogin_model_1 = require("../model/userLogin.model");
// main code 
passport_1.default.use(new passport_local_1.Strategy({ usernameField: "email" }, async function (email, password, done) {
    try {
        let user = await userLogin_model_1.userLoginCollection.findOne({ email: email });
        if (!user) {
            return done(null, false, { message: "No user found !" });
        }
        else {
            let isMatched = await bcrypt_1.default.compare(password, user.password);
            if (isMatched) {
                return done(null, user);
            }
            else {
                return done(null, false, { message: "Password is incorrect !" });
            }
        }
    }
    catch (err) {
        return done(err);
    }
}));
passport_1.default.serializeUser(function (user, done) {
    done(null, user._id);
});
passport_1.default.deserializeUser(async function (id, done) {
    try {
        let user = await userLogin_model_1.userLoginCollection.findById(id);
        return done(null, user);
    }
    catch (err) {
        return done(err);
    }
});
