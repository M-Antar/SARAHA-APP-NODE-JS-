import { Token } from "../../model/token.model.js";
import { generateToken, verifyToken } from "../Token/index.js";
import  errorTypes, { statusCodes } from "../../utils/error/errors.js";
import APIError from "./APIError.js";

export const asyncerrorHandler = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((error) => {
       next(error)
    });
  };
};
// next when have parameter call special middlewear take four postinol argument (err,req,res,next) >> its implementaion log error && res.send 
 
export const globalErrorHandler =  async function (err,req,res,next) {

  console.log("in");
  
  if (err.message =="jwt expired"){

  const refreshToken = req.headers.refreshtoken;

  console.log("xxxxxxxxxxxxxxxxxx");
  console.log({refreshToken});

  const payload = verifyToken(refreshToken)

  

  const tokenExist = await Token.findOneAndDelete({
    token:refreshToken,
    user:payload.id,
    type:"refresh"
  })


  if(!tokenExist){
        throw new APIError("Invalid Refresh Token",statusCodes.NOT_FOUND,errorTypes.NOT_FOUND)
  }

const accessToken = generateToken({
  payload: { id: payload.id },
  options: { expiresIn: "15m" }
})

const newRefreshToken = generateToken({
  payload: { id: payload.id },
  options: { expiresIn: "7d" }
})


  await Token.create({
    token:newRefreshToken,
    user:payload.id,
    type:"refresh",
  })

  res.status(200).json({
  message: "refresh token done",
  data: {
    accessToken,
    refreshToken: newRefreshToken
  }
});


  }
  res.status(err.statusCode||500).json({message:err.message,success:false,stack:err.stack})
  }