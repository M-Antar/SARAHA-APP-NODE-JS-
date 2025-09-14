import fs from "node:fs/promises";
import { fileTypeFromBuffer } from "file-type";
import APIError from "../utils/error/APIError.js";
import errorTypes, { statusCodes } from "../utils/error/errors.js";

export const fileValidation = (allowedTypes = ["image/jpeg", "image/png"]) => {
    return async (req, res, next) => {

            if (!req.file || !req.file.path) {
            throw new APIError("No file uploaded",statusCodes.BAD_REQUEST,errorTypes.BAD_REQUEST)
            }

            const buffer = await fs.readFile(req.file.path);
            const type = await fileTypeFromBuffer(buffer);

            if (!type || !allowedTypes.includes(type.mime)) {
            throw new APIError("invalid type format",statusCodes.IMAGE_UPLOAD_ERROR,errorTypes.IMAGE_UPLOAD_ERROR)
            }
            next();   
           };
};
