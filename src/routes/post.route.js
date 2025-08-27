const express = require("express");
const {postUploadController} = require("../controllers/post.controller.js");
const multer = require("multer");
const authMiddleware  = require("../middleware/auth.middleware");
const postModel = require("../models/post.model.js");

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.route("/create")
    .get((req , res) => res.render("post/create"))
    .post(upload.single("image") , authMiddleware ,postUploadController);

router.route("/edit/:id")
    .get(async (req, res) => {
        const postId = req.params.id;
        const post = await postModel.findById(postId);
        res.render("post/edit", { post });
    })
    .post(upload.single("image"), authMiddleware, async (req, res) => {
        const postId = req.params.id;
        const { caption, existingImage } = req.body;
        const file = req.file;

        const updatedData = { caption };

        try {
            if (file) {
                const { uploadImage } = require("../service/imagekitSevice");
                const uploadedUrl = await uploadImage(file.buffer);
                if (uploadedUrl) updatedData.image = uploadedUrl;
            } else if (existingImage) {
                updatedData.image = existingImage;
            }

            await postModel.findByIdAndUpdate(postId, updatedData);
            res.redirect("/");
        } catch (err) {
            console.error(err);
            res.status(500).send("Failed to update post");
        }
    });

router.post("/delete/:id", authMiddleware, async (req, res) => {
    const postId = req.params.id;
    try {
        await postModel.findByIdAndDelete(postId);
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Failed to delete post");
    }
});

module.exports = router;