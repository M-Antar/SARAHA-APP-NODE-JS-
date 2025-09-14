import jwt from "jsonwebtoken"
import { User } from "../../model/user.model.js";
import bcrypt from "bcrypt"
import fs from "fs"
import { verifyToken } from "../../utils/Token/index.js";
import APIError from "../../utils/error/APIError.js";
import clodinary, { deleteFolder, uploadFile } from "../../utils/cloud/cloudinary.config.js";
import  errorTypes, { statusCodes } from "../../utils/error/errors.js";





// const uploadProfilePicture = async function(req,res,next){

// if(req.user?.pp?.public_id){
//   fs.unlinkSync(req.user.pp)
// }
  
//   const payload = verifyToken(req.headers.authorization)
      
//   const userId = payload.id;

//    const userExist =  await User.findByIdAndUpdate(userId,{pp:req.file.path},{new:true})
//    if(!userExist || userExist.isverified==false){
//      throw new APIError("User not found",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
//    }

//     console.log(req.file);
    
//     req.user.pp = req.file.path;
//     await req.user.save();
//    res.status(200).json({message:"done",data:req.user,file:req.file})
// }

 const refreshToken = async function (req, res, next) {
  const payload = verifyToken(req.headers.authorization)

  if(!payload){
   throw new APIError("invalid refresh token",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
  }
  
      const newAccessToken = jwt.sign(
      {
        id: payload.id,
        email: payload.email,
      },
      process.env.SECRET,
      {
        expiresIn: "2s",
      }
    );

    res.status(200).json({ message: "Token refresheddd", token: newAccessToken });
};
 const uploadProfilePictureCloud = async (req, res) => {
  const user = req.user;

  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }

  if (user.pp?.public_id) {
    console.log("innnnnnnnnnnnn");
    
    await deleteFolder(`SARAHA_APP/USERS/${user._id}`);
  }

  const { secure_url, public_id } = await uploadFile({
    path: req.file.path,
    options: { folder: `SARAHA_APP/USERS/${user._id}/PROFILE-PIC` },
  });

  user.pp = { secure_url, public_id };
  await user.save();

  return res.status(200).json({
    success: true,
    message: "Profile picture updated successfully",
    data: user.pp,
  });
};

export const getUser = async function (req, res, next) {
  const data = await User.findOne(
    { _id: req.user.id }
  ).populate("messages");

  return res.status(200).json({
    success: true,
    data,
  });
};


export{refreshToken,uploadProfilePictureCloud}

