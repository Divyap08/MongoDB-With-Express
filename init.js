const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

//mongoose connection establish
main()
 .then(() => {
    console.log("connenction successful");
})
 .catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsup");
}

// Array of sample chat documents to insert into MongoDB
let allChats = [
    {
    from: "San",
    to: "Div",
    msg: "Send",
    created_at: new Date(),
    },
    {
    from: "pol",
    to: "patil",
    msg: "okok",
    created_at: new Date(),
    },
    {
    from: "vedanti",
    to: "Div",
    msg: "done",
    created_at: new Date(),
    },
    {
    from: "San",
    to: "pooja",
    msg: "byy",
    created_at: new Date(),
    },    
];

Chat.insertMany(allChats);
