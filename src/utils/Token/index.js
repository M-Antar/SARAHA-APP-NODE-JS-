import jwt from "jsonwebtoken"  


export const verifyToken = (token,s=process.env.SECRET)=>{
return jwt.verify(token,s)
}   

export const generateToken = ({payload,secretKey=process.env.SECRET,options={expiresIn:"15m"}}) =>{
   return jwt.sign(payload,secretKey,options);
}