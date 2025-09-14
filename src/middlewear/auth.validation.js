import { Token } from "../model/token.model.js";
import { User } from "../model/user.model.js";
import APIError from "../utils/error/APIError.js";
import { verifyToken } from "../utils/Token/index.js";
import  errorTypes, { statusCodes } from "../utils/error/errors.js";

export const isAuthenticated = async (req, res, next) => {       
const token = req.headers.authorization;
if (!token) {
    throw new Error("token is required", { cause: 404 });
}

 const payload = verifyToken(token);
 const blockedToken = await Token.findOne({token,type:"access"})

 if(blockedToken){
    throw new APIError("Blocked Token",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
 }
// check user in DB
const userExist = await User.findById(payload.id); // {} | null
// console.log(userExist);

 if (!userExist) {
    throw new APIError("user not found",statusCodes.AUTH_ERROR,errorTypes.AUTH_ERROR)
 }

if (userExist.credentialUpdatedAt.getTime() > payload.iat * 1000) {
  throw new APIError("Token Expired", statusCodes.AUTH_ERROR, errorTypes.AUTH_ERROR);
}

 req.user=userExist;
return next();
}