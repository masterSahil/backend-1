const express = require("express");
const app = express();
require("dotenv").config();

const connectDB = require("./config/db")

const port = process.env.PORT;

connectDB();

app.listen(port, ()=>{
    console.log(`http://localhost:${port}/`);
})