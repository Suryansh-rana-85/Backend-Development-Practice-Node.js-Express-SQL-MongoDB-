const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const Chat = require("./models/chat.js");
const methodOverride = require('method-override');
const ExpressError = require("./ExpressError");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


main()
    .then(() => {
        console.log("connection successful");
    })
    .catch((err) => {
        console.log(err);
    }
);

async function main() {
    // await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
};

// GET REQUEST 
app.get("/chats", asyncWrap(async (req, res) => {
        let chats = await Chat.find();
        res.render("index.ejs", { chats });
}));

// NEW Route 
app.get("/chats/new", (req, res) => {
    res.render("new.ejs");
});

// Create Route
app.post("/chats", asyncWrap(async(req, res, next) => {
        // Create new chat 
        let { from, to, msg } = req.body;
        let newChat = new Chat({  
            from: from,
            to: to,
            msg: msg,
            created_at: new Date(),
        });
        // Save new chat 
        await newChat.save()
            // .then((res) => {
            //     console.log("new chat was saved");
            // })
            // .catch((err) => {
            //     console.log(err)
            // });
        res.redirect("/chats");
}));

// wrapasync
function asyncWrap(fn) {
    return function(req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    }
}

// NEW - Show Route
app.get("/chats/:id", asyncWrap(async (req, res, next) => {
        let { id } = req.params;
        let chat = await Chat.findById(id);
        // if(!chat) {
        //     next(new ExpressError(404, "Chat not found"));
        // }
        res.render("edit.ejs", { chat });
}));

// EDIT Route 
app.get("/chats/:id/edit", asyncWrap(async (req, res) => {
        let { id } = req.params;
        let chat = await Chat.findById(id);
        res.render("edit.ejs", { chat });  
}));

// UPDATE Route 
app.put("/chats/:id", asyncWrap(async (req, res) => {
        let { id } = req.params;
        let { msg: newMsg } = req.body;
        const updatedChat = await Chat.findByIdAndUpdate(
            id,
            { msg: newMsg },
            { runValidators: true, new: true },
        );
        res.redirect("/chats");
}));

// Destroy Route
app.delete("/chats/:id", asyncWrap(async (req, res) => {
        let { id } = req.params;
        const deletedChat = await Chat.findByIdAndDelete(id);
        console.log(deletedChat);
        res.redirect("/chats");
}));

app.get('/', (req, res) => {
    res.send("root is working");
});

const handleValidationErr = (err) => {
    console.log("This is a validation error, Please follow rules");
    console.dir(err.message);
    return err;
}

// Mongoose Errors
app.use((err, req, res, next) => {
    console.log(err.name);
    if(err.name === "ValidationError") {
        err = handleValidationErr(err);
    }
    next(err);
});

// Error handling middleware
app.use((err, req, res, next) => {
    let {status = 500, message = "Some Error Occured" } = err;
    res.status(status).send(message);
});

app.listen('8080', () => {
    console.log("app is listening to port: 8080");
});

// let chatsNew = [
//     {
//     from: "Alice",
//     to: "Bob",
//     msg: "Hey Bob, did you finish the report?",
//     created_at: new Date("2025-06-10T14:30:00Z")
//   },
//   {
//     from: "Bob",
//     to: "Alice",
//     msg: "Almost done! I'll send it by tonight.",
//     created_at: new Date("2025-06-10T14:35:00Z")
//   },
//   {
//     from: "Charlie",
//     to: "David",
//     msg: "Are we still on for the meeting tomorrow?",
//     created_at: new Date("2025-06-11T09:00:00Z")
//   },
//   {
//     from: "David",
//     to: "Charlie",
//     msg: "Yes, see you at 10 AM!",
//     created_at: new Date("2025-06-11T09:05:00Z")
//   },
//   {
//     from: "Eva",
//     to: "Frank",
//     msg: "Can you send me the project files?",
//     created_at: new Date("2025-06-12T11:20:00Z")
//   }
// ];

// Chat.insertMany(chatsNew);



