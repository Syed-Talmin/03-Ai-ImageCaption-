const express = require("express");
const multer = require("multer");
const axios = require("axios");
const {generateCaption} = require("../service/aiCaptionGenerator.js");


const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// Accept either a multipart file (upload) or a text field `image` containing an existing image URL.
router.post("/", upload.single("image"), async (req , res) => {
        try {
             let imgBuffer;

             // If a new file was uploaded, multer will populate req.file
             if (req.file && req.file.buffer) {
                 imgBuffer = req.file.buffer;
                     } else if (req.body && req.body.imageUrl) {
                         // If client sent an existing image URL (string), fetch it and convert to buffer
                         const imageUrl = req.body.imageUrl;
                 const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
                 imgBuffer = Buffer.from(response.data);
             } else {
                 return res.status(400).json({ error: "No image provided" });
             }

             const caption =  await generateCaption(imgBuffer);
                res.json({ caption });
        } catch (error) {
                 console.error(error);
                res.status(500).json({ error: "Failed to generate caption" });
        }
})

module.exports = router;