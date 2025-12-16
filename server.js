import express from "express";
import userRoute from "./routers/userRoute.js";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
dotenv.config();

const myApp=express();
myApp.use(cors());
myApp.use(bodyParser.json());
myApp.use("/auth",userRoute);
myApp.listen(3000,()=>console.log(`My server is running on port:3000`));
