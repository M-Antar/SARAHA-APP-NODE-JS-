
import rateLimit from "express-rate-limit"
import { connectdb } from "./DB/connection.js"
import { authRouter } from "./module/auth/auth.controller.js"
import { userRouter } from "./module/user/user.controller.js"
// import fs from "fs"
import { startDeleteInactiveUsersCron } from "./utils/cron/index.js"
import { globalErrorHandler } from "./utils/error/index.js"
import APIError from "./utils/error/APIError.js"
import errorTypes, { statusCodes } from "./utils/error/errors.js"
import { messageRouter } from "./module/message/message.controller.js"





export  function bootsrap (app,express){

    const limiter = rateLimit({
        windowMs:15*60*1000, //15m
        limit:20,
        message:"too many requests now try again later..",
        handler:(req,res,next,options)=>{
        throw new APIError("too many requests now try again later..",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)

        },
        legacyHeaders:false,
        identifier:(req,res,next)=>{
            return req.ip; // ount 3 request for each ip  
        }
    })
    app.use(limiter)
    //can make limiter on special url 
    //can make multiple limiter with diff configs for each url
    app.use(express.json())
    // app.use("/uploads", express.static("uploads"))
    app.use("/message",messageRouter)
    app.use("/auth",authRouter)
    app.use("/user",userRouter)

    startDeleteInactiveUsersCron()

    
    app.use( globalErrorHandler)


    connectdb()
}