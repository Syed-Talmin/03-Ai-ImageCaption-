const postModel = require("../models/post.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const indexController = async (req , res) => {
    const posts = await postModel.find({}).populate("creator");

    let currentUser = null;
    try {
        const token = req.cookies?.token;
        if (token) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            currentUser = await userModel.findById(decoded.id);
        }
    } catch (error) {
        
    }
    res.render("index", { posts, currentUser });
}

module.exports = { indexController };