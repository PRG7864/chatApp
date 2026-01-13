const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

main()
  .then(() => {
    console.log("Connection Successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatApp");
}

app.get("/chats", async (req, res)=>{
    const chats = await Chat.find();
    res.render("chats.ejs", {chats});

})

app.post("/chats", async (req, res)=>{
    const { From, To, msg } = req.body;
    const chat = new Chat({From:From, To:To, msg:msg, createdAt: new Date()});
    await chat.save();
    res.redirect("/chats");
});

app.get("/", (req, res) => {
  res.send("Its working");
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
