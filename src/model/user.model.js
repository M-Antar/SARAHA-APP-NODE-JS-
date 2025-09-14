
import { model, Schema } from "mongoose"
import { type } from "node:os";

const schema = new Schema(
  {
    firstName: { 
      type: String, 
      required: true
     },
    lastName: { 
      type: String, 
      required: true
     },
    email: {
       type: String,
        required: true,
         unique: true
       },
    password: {
       type: String,
        required: true
     },
    phone: {
       type: String, 
       required: true
     },
    age: { 
      type: Number, 
      required: true 
  },
    otp: Number,
    otpExpire: Date,
    isverified: { type: Boolean, default: false },
    userAgent: {
    type: String,
    pp:{
      type:String
    },
     enum: ["local", "google"],
    default: "local"
},
  credentialUpdatedAt:{
    type:Date,
    default:Date.now() // as when Register

  },
pp:{
  secure_url : String,
  public_id:String
},deletedAt:{
  type:Date
},
},
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);


schema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
}).set(function (value) {
  const [first, last] = value.trim().split(" ");
  this.firstName = first;
  this.lastName = last;
});


schema.virtual("dob")
  .get(function () {
    if (!this.age) return null;
    const year = new Date().getFullYear() - this.age;
    return new Date(`${year}-01-01`);
  })
  .set(function (value) {
    const dobDate = new Date(value);
    const today = new Date();
    let age = today.getFullYear() - dobDate.getFullYear();
    this.age = age;
  });


  schema.virtual("messages",{
    ref:"Message",
    localField:"_id",
    foreignField:"receiver"
  })

export const User = model("User", schema);
