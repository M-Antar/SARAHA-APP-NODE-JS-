// multer.cloud.js
import multer, { diskStorage } from "multer";

export function fileUploadCloud({ allowedFiles = ["image/jpeg", "image/png"] } = {}) {
    const storage = diskStorage({});
    const fileFilter = (req, file, cb) => {
        if (allowedFiles.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("invalid type format", { cause: 400 }), false);
        }
    };
    return multer({
        storage,
        fileFilter,
        limits: { fileSize: 5 * 1024 * 1024 }
    });
}
