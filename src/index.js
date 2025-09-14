import express from "express"
import { bootsrap } from "./app.controller.js"
// import { schedule } from "node-schedule"
import pkg from "node-schedule"
import { User } from "./model/user.model.js"
import { deleteFolder } from "./utils/cloud/cloudinary.config.js"
import { Message } from "./model/message.model.js"
const schedule = pkg
schedule.scheduleJob("* * * * *",async()=>{
const users = await User.find({ deletedAt: { $lte: new Date(Date.now() - 2* 60 * 1000) } })
    for(const user of users){
        await deleteFolder(`SARAHA_APP/USERS/${user._id}`)  
    }
   await User.deleteMany({deletedAt:{$lte:Date.now()- 2*60*1000}})

   await Message.deleteMany({
    receiver:{$in:users.map((user)=>user._id)}
   })
   console.log(users);
   
})
const app = express()
const port =process.env.port    
bootsrap(app,express)
app.listen(port,()=>{
    console.log(`app is running on port ${port}`);
})
