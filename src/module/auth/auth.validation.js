import joi from"joi"
export const registerSchema = joi.object({
         fullName:joi.string().min(4).max(30).required(),
         email:joi.string().email(),
         password: joi.string().regex(/^[A-Za-z0-9]{8,30}$/).required(),
         phone:joi.string().length(11),
         dob:joi.date()
}).required().messages({
  "any.required": "Value of body is required"
});

export const verifyEmailSchema = joi.object({
  email: joi.string().email().required(),
  otp: joi.string().length(5).required()
}).required()

export const resendEmailSchema = joi.object({
  email: joi.string().email().required()
}).required()

export const loginSchema = joi.object({
  email: joi.string().email().required(),
  password: joi.string().regex(/^[A-Za-z0-9]{8,30}$/).required()
}).required()

export const newpassSchema = joi.object({
    email: joi.string().email().required(),
    otp: joi.string().length(5).required(),
    newpass:joi.string().regex(/^[A-Za-z0-9]{8,30}$/).required(),
    repassword:joi.string().regex(/^[A-Za-z0-9]{8,30}$/).valid(joi.ref("newpass"))
}).unknown(true).required()

export const newProfileSchema = joi.object({
  fullName: joi.string().min(4).max(30).required(),
  phone: joi.string().length(11).required(),
  dob: joi.date().required(),
  otp: joi.string().length(5).required(),
});