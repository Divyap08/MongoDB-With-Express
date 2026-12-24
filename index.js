const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

app.set("views", path.join(__dirname,"views"));
app.set("view engine","ejs");

//mongoose connection establish
main()
 .then(() => {
    console.log("connenction successful");
})
 .catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsup");
}

//Root route creating
app.get("/", (req,res) => {
    res.send("Root is working");
});

//server setup
app.listen(8080, () => {
    console.log("server is listening on port 8080");
});