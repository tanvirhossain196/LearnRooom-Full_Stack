"use strict";
// import All The Modules , Packages And Objects : 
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
exports.myServer = void 0;
const express_1 = __importDefault(require("express"));
const https = __importStar(require("https"));
const fs = __importStar(require("fs"));
const morgan_1 = __importDefault(require("morgan"));
const cors_1 = __importDefault(require("cors"));
const path = __importStar(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const passport_1 = __importDefault(require("passport"));
const express_session_1 = __importDefault(require("express-session"));
const connect_mongo_1 = __importDefault(require("connect-mongo"));
require("./authentication/passport.auth");
const swagger_1 = require("./swagger/swagger");
const user_router_1 = require("./router/user.router");
//Creating Server : 
let app = (0, express_1.default)();
let myServer = https.createServer({
    key: fs.readFileSync(path.join(__dirname, "SSL", "key.pem")),
    cert: fs.readFileSync(path.join(__dirname, "SSL", "cert.pem"))
}, app);
exports.myServer = myServer;
// Connect With Server : 
app.use(express_1.default.urlencoded({ extended: false }));
app.use(express_1.default.json());
app.use(express_1.default.static(path.join(__dirname, "..", "src", "public")));
// console.log(path.join(__dirname , ".." , "public")) ;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "src", "views"));
app.use((0, morgan_1.default)("dev"));
app.use((0, cors_1.default)());
// configure the passport
app.set("trust proxy", 1);
app.use((0, express_session_1.default)({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
    store: connect_mongo_1.default.create({
        mongoUrl: process.env.DB_LINK,
        collectionName: "cookies"
    })
}));
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
app.use(user_router_1.userRoute);
// Request-Response-Cycle : 
app.get("/", function (req, res) {
    if (req.isAuthenticated()) {
        res.render("student");
    }
    else {
        res.render("index");
    }
});
// configure the swagger 
app.use("/api-docs", swagger_1.swaggerUi.serve, swagger_1.swaggerUi.setup(swagger_1.swaggerSpec));
// handle the router error 
app.use(function (req, res, next) {
    res.status(404).json({
        status: 404,
        data: "No Page Found !"
    });
});
// Handle The Server Error 
app.use(function (err, req, res, next) {
    res.status(500).json({
        status: 500,
        data: "Find Server Error !",
        error: err.message
    });
});
