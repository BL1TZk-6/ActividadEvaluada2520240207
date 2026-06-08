import multer from "multer";
import {cloudinaryStorage} from "cloudinary";
import {V2 as cloudinary} from "../../config.js"
import { config } from "dotenv";

cloudinary.config({
    cloud_name: config.cloudinary.cloud_name,
    api_key: config.cloudinary.cloudinary_api_key,
    api_secret: config.cloudinary.cloudinary_api_secret
})

const Storage = new cloudinaryStorage ({
    cloudinary,
    params: {
        folder: "grupo 1B",
        allowed_formats: ["JPG", "PNG", "JPEG"]
    }
})

const upload = multer ({Storage})

export default upload;