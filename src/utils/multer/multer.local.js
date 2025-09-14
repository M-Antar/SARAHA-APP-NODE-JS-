import multer, { diskStorage }  from "multer";
import fs from "fs"
import { nanoid } from "nanoid";
export function fileUpload ({folder,allowedFiles=["image/jpeg","image/png"]}={}){
    const storage = diskStorage({
        destination:(req,file,cb)=>{
            let dist= `uploads/${req.user._id}/${folder}`
           if(!fs.existsSync(dist)){
             fs.mkdirSync(dist,{recursive:true})
           }
            cb(null,dist)
        },
        filename:(req,file,cb)=>{
            cb(null,nanoid(5)+" _ "+ file.originalname)
        }
    })
    const fileFilter = (req,file,cb)=>{
        if(allowedFiles.includes(file.mimetype)){ 
            cb(null,true)
        }else{
            cb(new Error("invalid type format",{cause:400}),false)
        }
    }
return multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
})
}