import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadImages } from "../controllers/uploadController.js";

const router = express.Router();

// Field name “images”, up to 10 files
router.post("/", upload.array("images", 10), uploadImages);

export default router;
