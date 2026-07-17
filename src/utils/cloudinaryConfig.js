import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import multerStorageCloudinary from "multer-storage-cloudinary";

import { config } from "../../config.js";

const { CloudinaryStorage } = multerStorageCloudinary;

cloudinary.config({
    cloud_name: config.cloudinary.cloudinary_name,
    api_key: config.cloudinary.cloudinary_api_key,
    api_secret: config.cloudinary.cloudinary_api_secret
});

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "API_REST_20230294",
        allowed_formats: ["jpg", "png", "jpeg", "webp", "svg", "xlsx", "docx", "pdf", "mp4"]
    }
});

const upload = multer({ storage });
console.log(multerStorageCloudinary);

export default upload;