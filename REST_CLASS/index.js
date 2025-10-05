const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override')

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.set("public", path.join(__dirname, "/public"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.use(express.static(path.join(__dirname, "/public")));

let posts = [
    {
        id: uuidv4(),
        username: "apna College",
        content: "I love coding!"
    },
    {
        id: uuidv4(),
        username: "shradhha Khapra",
        content: "Hardwork is the key to achieve success"
    },
    {
        id: uuidv4(),
        username: "rahul Kumar",
        content: "I got selected for my 1st internship"
    }
];

// Get Request - get all posts 
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// Post Request - new post form
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

// submit the new post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    // res.send("Post request working");
    res.redirect("/posts"); // redirects to the main page
});

// Get specific post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    console.log(id);
    // res.send("Request working");
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});

// update specific post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    res.redirect("/posts");
});
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { id, post });
});

// delete specific post
app.delete("/posts/:id", (req, res) =>{
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
    console.log("Delete request working");
})

app.listen(port, () => {    
    console.log(`listening to port ${port}`)
});