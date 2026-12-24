const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

// Import Chat model from the models folder to use it in this file
const Chat = require("./models/chat.js");

// Tell Express where our EJS files (views folder) are stored
app.set("views", path.join(__dirname,"views"));

// Tell Express to use EJS as the template engin
app.set("view engine","ejs");

// To link css file
app.use(express.static(path.join(__dirname,"public")));

//mongoose connection establish
main()
 .then(() => {
    console.log("connenction successful");
})
 .catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsup");
}

//1-Index Route
app.get("/chats", async (req,res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", {chats});
});

// Create a new chat document using Chat model
// let chat1 = new Chat({
//     from: "Sanika",
//     to: "Divya",
//     msg: "Send me notes",
//     created_at: new Date()
// });
// // Save the chat document in MongoDB
// chat1.save()
//  .then( (res) => {
//     console.log(res); // Display saved document if successful
//  })
//  .catch( (err) => {
//     console.log(err);  // Display error if saving fails
//  });


//Root route creating
app.get("/", (req,res) => {
    res.send("Root is working");
});

//server setup
app.listen(8080, () => {
    console.log("server is listening on port 8080");
});