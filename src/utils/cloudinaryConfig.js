import multer from "multer";
import {CloudinaryStorage} from "multer-storage-cloudinary"
import {v2 as cloudinary} from "cloudinary"
import { config } from "../../config.js";


cloudinary.config({
    cloud_name: config.cloudinary.clodinary_name,
    api_key: config.cloudinary.cloudinary_api_key,
    api_secret: config.cloudinary.cloudinary_api_secret
})

const Storage = new CloudinaryStorage ({
    cloudinary,
    params: {
        folder: "grupo1B",
        allowed_formats: ["jpg", "png", "jpeg"]
    }
})

const upload = multer ({Storage})

export default upload;