import { User } from "../../model/user.model.js";
import bcrypt from "bcrypt"
import { sendmail } from "../../utils/email/index.js";
import { generateOTP } from "../../utils/OTP/index.js";
import { generateEncryption } from "../../utils/encrypt/dycrypt/index.js";
import APIError from "../../utils/error/APIError.js";
import  errorTypes, { statusCodes } from "../../utils/error/errors.js";
import { Token } from "../../model/token.model.js";
import { generateToken } from "../../utils/Token/index.js";



const register =  async function(req,res,next){

      const{fullName,email,password,phone,dob} =req.body;

      const userExist = await User.findOne({ email })

      if(userExist){
        throw new APIError("User already exist",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
      }

      const hashedpass = await bcrypt.hash(password, 10);

      if (!phone){
        throw new APIError("Phone is required",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)

      }

      const phoneEncrypted = generateEncryption({ plaintext: phone });


      const user = await User.create({
          fullName,
          email,
          password:hashedpass,
          phone:phoneEncrypted,
          dob
      })
      
      const {otp , otpExpire} = generateOTP()
      
      user.otp=otp
      user.otpExpire=otpExpire

      await sendmail({
          to:email,
          subject:"verify your account",
          html:`<p> your otp is ${otp} <p>`
      })

      await user.save()

      res.status(201).json({message:"user created successfully"})

}
const verify = async function (req, res, next) {
      const { otp, email } = req.body;

      const userExist = await User.findOne({
          email,
          otp,
          otpExpire:{$gt:Date.now()}
          });

      if (!userExist) {
         console.log("Query result:");
         throw new APIError("ivalid credintials",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
      }

      userExist.isverified=true
      userExist.otp=null
      userExist.otpExpire=null

      await userExist.save()

      res.status(200).json({ message: "Email verified successfully" });
}
const resendOTP = async function(req,res,next){
      const {email} = req.body

      const {otp,otpExpire}= generateOTP()

      const exist = await User.findOneAndUpdate({email},{otp,otpExpire})

      if(!exist){
      throw new APIError("user not found",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
      }

      await sendmail({
          to:email,
          subject:"resend otp",
          html:`<p> your new otp is ${otp} <p>`
      })

      res.status(200).json({message:"otp send successfully"})
}
const login = async function(req, res, next) {

      const { email, password, phone } = req.body;


      const userExist = await User.findOne({email})

      console.log(userExist);
      

    if (!userExist || !userExist.isverified){
        throw new Error("invalid credentials", { cause: 404 });
      }

      if (userExist.deletedAt) {
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

      if (userExist.deletedAt < threeMonthsAgo) {
        throw new APIError("This account has been permanently disabled", statusCodes.FORBIDDEN);
      }
}

      const match = bcrypt.compareSync(password, userExist.password);

      if (!match) {
      throw new APIError("ivalid credintials",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR) 
      }

      if (userExist.deletedAt) {
       userExist.deletedAt = undefined;
       await userExist.save();
}

      const accessToken = generateToken({
        payload:{
        id:userExist._id,},
        options:{expiresIn:"15m"}
      })

      const refreshToken = generateToken({payload:{
        id:userExist._id},
        options:{expiresIn:"7d"}
      })

      
      await Token.create({token:refreshToken,user:userExist._id,type:"refresh"})

        res.status(200).json({
        message: "log in done",
        data: {
        accessToken,
        refreshToken: refreshToken
  }
})

}

const logout = async function(req,res,next){
  const token = req.headers.authorization;

  await Token.create({token,user:req.user._id})

  res.status(200).json({message:"loged out successfully",success:true})
}
export const updatePassword = async (req, res, next) => {
  const { email, otp, newpass } = req.body;

  const userExist =  await User.findOne({email})

  // console.log(userExist.email);
  

  if(!userExist){
     throw new APIError("User Not Found",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
  }

  if(userExist.otp !== otp){
     throw new APIError("Invalid OTP",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
  }

  if(userExist.otpExpire < Date.now()){
     throw new APIError("OTP Epired",statusCodes.BAD_REQUEST,errorTypes.BAD_REQUEST)
  }

  userExist.password = await bcrypt.hash(newpass,10)
  userExist.credentialUpdatedAt=Date.now();
  userExist.otp=undefined;
  userExist.otpExpire=undefined

  console.log("updated");
  
  await userExist.save()

  await Token.deleteMany({user:userExist._id,type:"refresh"})
  
res.status(200).json({ message: "Password Updated Successfully" });

};
const deleteUser = async function (req, res, next) {
  //SOFT DELETE
await User.findByIdAndUpdate(req.user._id, { deletedAt: Date.now() })


//HARD DELETE
//   // delete user folder from (cloud or server )
//   if (req.user.pp?.public_id){
//     await  deleteFolder(`SARAHA_APP/USERS/${req.user._id}/PROFILE-PIC`)
//   }

// const deleted = await User.findByIdAndDelete(req.user._id);

// if (!deleted) {
//   throw new APIError("User not found",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)  
// }

res.status(200).json({ message: "User deleted successfully" });

}
export const updateProfile = async function(req,res,next) {
    const {fullName,phone,dob,otp} = req.body

    const user = await User.findById(req.user.id)

    if(!user){
      throw new APIError("User Not Found",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
    }

    if(user.otp!=otp){
     throw new APIError("Invalid OTP",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
    }

    user.fullName=fullName;
    const phoneEncrypted = generateEncryption({ plaintext: phone });
    user.phone=phoneEncrypted;
    user.dob=dob;
    await user.save()
    
  res.status(200).json({ message: "User Updated successfully" });

}




 
// const googlelogin = async function(req,res,next){
//     const{idToken} = req.body

//     const cleient = new OAuth2Client("")

//     const ticket = await cleient.verifyIdToken({idToken})
//     const payload = ticket.getPayload()

//     let userExist = await User.findOne({email:payload.email})

//     if(!userExist){
//       userExist = await User.create({
//         fullName:payload.name,
//         email:payload.email,
//         phone:payload.phone,
//         dob:payload.dob,
//         isverified:true,
//         userAgent:"google"
//       })
//     }
//     res.status(201).json({message:"login successfully",data:{ userExist}})
// }


export {register,verify,resendOTP,login,logout,deleteUser}