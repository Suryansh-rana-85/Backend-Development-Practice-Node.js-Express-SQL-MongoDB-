const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection successful");
    })
    .catch((err) => {
        console.log(err)
    });


async function main() {
    // await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

let allChats = [
    {
        from: "neha",
        to: "priya",
        msg: "send me your exam sheets, please, I need them soon",
        created_at: new Date()  // returns random standard time and date 
    },
    {
        from: "arjun",
        to: "ravi",
        msg: "can you share your project report with me ASAP?",
        created_at: new Date()
    },
    {
        from: "mira",
        to: "sara",
        msg: "please send me the notes for last week's lecture",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "vikram",
        msg: "send me the report as soon as you're done reviewing it",
        created_at: new Date()
    },
    {
        from: "sneha",
        to: "neha",
        msg: "please send me your assignments from last semester",
        created_at: new Date()
    }
];

Chat.insertMany(allChats);