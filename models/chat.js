const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
    From: {
        type: String,
        required: true
    },
    To: {
        type: String,
        required: true
    },
    msg: {
        type: String
    },
    createdAt: {
        type:Date,
        required: true,
        default: Date.now
    }
})

const chat = mongoose.model("chat", chatSchema);

module.exports = chat;