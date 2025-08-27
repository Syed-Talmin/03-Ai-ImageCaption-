const postModel = require("../models/post.model");
const { uploadImage } = require("../service/imagekitSevice");


const postUploadController = async (req , res) => {
    
    const {caption} =req.body;
    const image = req.file;

    if(!image || !caption) {
        return res.status(400).json({
            message:"image and caption is required"
        })
    }
    try {
       const uploadedImage =  await uploadImage(image.buffer);
        await postModel.create({
            image: uploadedImage,
            caption,
            creator: req.user.id
        })

        res.redirect("/");
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to upload image" });
    }
}


module.exports = {
    postUploadController
}