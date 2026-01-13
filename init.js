const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
  .then(() => {
    console.log("Connection Successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatApp");
}

let allChats = [
  {
    From: "Alice",
    To: "Bob",
    msg: "Hello Bob!",
    createdAt: new Date(),
  },
  {
    From: "Bob",
    To: "Alice",
    msg: "Hi Alice!",
    createdAt: new Date(),
  },
  {
    From: "Alice",
    To: "Bob",
    msg: "How are you?",
    createdAt: new Date(),
  },
  {
    From: "Bob",
    To: "Alice",
    msg: "I'm good, thanks!",
    createdAt: new Date(),
  },
];

Chat.insertMany(allChats);
