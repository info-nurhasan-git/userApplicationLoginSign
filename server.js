require("dotenv").config();//require('dotenv').config();
const PORT = process.env.PORT;
//file require
const app = require("./src/app");




// "/" route create
app.get("/",(req,res) => {
    res.send("home page");
});




//server is on
app.listen(PORT,() => {
    console.log(`server is running on this port ${PORT}`);
});
