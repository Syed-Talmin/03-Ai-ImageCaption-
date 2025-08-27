const express = require("express");
const authRoutes = require("./routes/auth.route.js");
const indexRoute = require("./routes/index.route.js")
const postRoutes = require("./routes/post.route.js")
const aiCaptionRoute = require("./routes/aiCaption.route.js")
const path = require("path");
const cookieParser = require("cookie-parser");

const app = express();

app.use("/ai-caption", aiCaptionRoute)

app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// routes here
app.use("/", indexRoute);
app.use("/auth", authRoutes);
app.use("/post" , postRoutes)


module.exports = app;