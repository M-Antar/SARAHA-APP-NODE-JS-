import { Router } from "express";
import * as authService from "./auth.service.js";
export const authRouter = new Router()      
import {asyncerrorHandler} from "../../utils/error/index.js"

import { isvalid } from "../../middlewear/validation.middlewear.js";
import { loginSchema, newpassSchema, newProfileSchema, registerSchema, resendEmailSchema, verifyEmailSchema } from "./auth.validation.js";
import { isAuthenticated } from "../../middlewear/auth.validation.js";


authRouter.post("/register",isvalid(registerSchema), asyncerrorHandler(authService.register)) // if data come as form data use middlewear use fileupload().none() to parse data 
authRouter.post("/verify-account",isvalid(verifyEmailSchema) ,asyncerrorHandler(authService.verify))
authRouter.post("/resend-otp",isvalid(resendEmailSchema) ,asyncerrorHandler(authService.resendOTP))
authRouter.post("/login",isvalid(loginSchema) ,asyncerrorHandler(authService.login))
authRouter.delete("/delete", isAuthenticated ,asyncerrorHandler(authService.deleteUser))
authRouter.post("/log-out",isAuthenticated,authService.logout)
authRouter.patch("/newpass",isAuthenticated,isvalid(newpassSchema),asyncerrorHandler(authService.updatePassword))
authRouter.patch("/update-profile",isAuthenticated,isvalid(newProfileSchema),asyncerrorHandler(authService.updateProfile))  






