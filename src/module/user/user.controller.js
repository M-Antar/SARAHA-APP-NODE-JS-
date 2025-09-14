import { Router } from "express";
import * as userService from "./user.service.js";
import { isvalid } from "../../middlewear/validation.middlewear.js";

import { asyncerrorHandler } from "../../utils/error/index.js";
import{fileValidation} from "../../middlewear/filevalidation.middlewear.js"
import { isAuthenticated } from "../../middlewear/auth.validation.js";
import { fileUpload } from "../../utils/multer/multer.local.js";
import { fileUploadCloud } from "../../utils/multer/multer.cloud.js";




export const userRouter = new Router()


// userRouter.post("/upload-pp",
//     isAuthenticated, // to check userexistance before enter our service & can pass userexist as filed in reqto use it in service
//     fileUpload({folder:"profile-picture"}).single("pp"),
//     fileValidation(),
//     userService.uploadProfilePicture)
userRouter.patch("/refresh-token",asyncerrorHandler(userService.refreshToken))
userRouter.post("/upload-pp--cloud",isAuthenticated,fileUploadCloud().single("pp"),userService.uploadProfilePictureCloud)
userRouter.get("/",isAuthenticated,userService.getUser)