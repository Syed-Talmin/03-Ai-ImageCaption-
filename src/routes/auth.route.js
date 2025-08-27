const express = require("express");
const { registerController, loginController, logoutController } = require("../controllers/auth.controller");

const router = express.Router();


router.route("/register")
    .get((req , res) => res.render("Auth/register"))
    .post(registerController);

router.route("/login")
    .get((req , res) => res.render("Auth/login"))
    .post(loginController)

router.get("/logout", logoutController);

module.exports = router;