
import { Message } from "../../model/message.model.js";
import  { uploadFiles } from "../../utils/cloud/cloudinary.config.js";
import APIError from "../../utils/error/APIError.js";
import errorTypes, { statusCodes } from "../../utils/error/errors.js";

export const sendMessage = async function (req,res,next) {
    console.log({req});
    console.log("FILES BEFORE UPLOAD:", req.files);

    
    const {content} = req.body
    const {receiver} = req.params
    const files = req.files

    if(req.user._id == receiver){ //send message for himself
    throw new APIError("cant do this service", statusCodes.BAD_REQUEST, errorTypes.BAD_REQUEST);
    }


const attachments = await uploadFiles(files,{folder: `SARAHA_APP/USERS/${req.user._id}/MESSAGES`})

console.log("ATTACHMENTS AFTER UPLOAD:", attachments);


    await Message.create({
        content,
        receiver,
        attachments
    })

    res.status(201).json({Message:"message created successfully"})
}

export const getSpecificMessage = async function (req, res, next) {
  const { id } = req.params;

  const message = await Message.findOne(
    { _id: id, receiver: req.user._id },
    {},
    { populate: [{ path: "receiver", select: "-password -createdAt -updatedAt -__v -otp -otpExpire -dob -id -credentialUpdatedAt -isverified" }] }
  );

  if (!message) {
    throw new APIError("message not found", statusCodes.NOT_FOUND, errorTypes.NOT_FOUND);
  }

  res.status(200).json({ data: message });
};
