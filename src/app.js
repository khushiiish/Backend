import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
const allowedOrigins=process.env.CORS_ORIGIN?.split(",").map((origin)=>origin.trim());
//basic configurations
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(express.static("public"));
app.use(cookieParser());
//cors configurations
app.use(cors({
    origin:(origin,callback)=>{
        if(!origin || !allowedOrigins || allowedOrigins.includes("*") || allowedOrigins.includes(origin)){
            return callback(null,true);
        }
        return callback(new Error("Not allowed by CORS"));
    },
    credentials:true,
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedHeaders:["Content-Type","Authorization"],
}))
//import the routes
import healthCheckRouter from "./routes/healthcheck.routes.js";
import authRouter from "./routes/auth.routes.js";
//use the routes
app.use("/api/v1/healthcheck",healthCheckRouter);
app.use("/api/v1/auth",authRouter);
app.use("/api/v1/projects",projectRouter);
app.get("/", (req, res) => {
    res.send("welcome to basecampy");
});
app.use((err,req,res,next)=>{
    const statusCode=err.statusCode || 500;
    return res.status(statusCode).json({
        success:false,
        message:err.message || "Internal server error",
        errors:err.errors || []
    });
});
export default app;
