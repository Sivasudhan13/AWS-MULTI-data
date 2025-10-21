export const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded." });
    }

    const filesInfo = req.files.map((file) => ({
      originalName: file.originalname,
      key: file.key,
      location:
        file.location || `s3://${process.env.AWS_BUCKET_NAME}/${file.key}`,
      size: file.size,
      contentType: file.mimetype,
    }));

    res.status(200).json({
      message: "Files uploaded successfully",
      files: filesInfo,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};
