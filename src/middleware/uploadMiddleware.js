import multer from "multer";
import multerS3 from "multer-s3";
import s3Client from "../config/s3.js";
import { v4 as uuidv4 } from "uuid";

// Note: multer-s3 v3 supports AWS SDK v3
const upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: process.env.AWS_BUCKET_NAME,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    acl: "private",
    key: (req, file, cb) => {
      const uniqueName = `uploads/${Date.now()}_${uuidv4()}_${
        file.originalname
      }`;
      cb(null, uniqueName);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"), false);
    }
  },
});

export default upload;
