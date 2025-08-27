require("dotenv").config();
const connectToDb = require("./src/db/db");
const app = require("./src/app");


const port = process.env.PORT || 3000;

connectToDb().then(() => {
    app.listen(port, () => {
        console.log("Server is running on port", port);
    });
})
