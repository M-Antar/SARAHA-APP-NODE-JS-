import { Router } from "express";
import { fileUpload } from "../../utils/multer/multer.local.js";
import { isvalid } from "../../middlewear/validation.middlewear.js";
import { getMessageSchema, sendMessageSchema } from "./message.validation.js";
import { getSpecificMessage, sendMessage } from "./message.service.js";
import { fileUploadCloud } from "../../utils/multer/multer.cloud.js";
import { isAuthenticated } from "../../middlewear/auth.validation.js";
export const messageRouter = new Router()

messageRouter.post("/:receiver",isAuthenticated,fileUploadCloud().array("attachments",2),isvalid(sendMessageSchema),sendMessage)
messageRouter.get("/:id",isAuthenticated,isvalid(getMessageSchema),getSpecificMessage)


