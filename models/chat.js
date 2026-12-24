const mongoose = require("mongoose");

//Schema
const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true,
    },
    to: {
        type: String,
        required: true,   
    },
    msg: {
        type: String,
        maxLength: 50,
    },
    created_at: {
        type: Date,
        required: true,
    },
});

//model creation
const Chat = mongoose.model("Chat", chatSchema);

// Export the model so we can use it in other files
module.exports = Chat;