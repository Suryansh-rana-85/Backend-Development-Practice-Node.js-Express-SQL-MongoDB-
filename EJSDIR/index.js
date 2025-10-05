const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

// when in the same directory in which file is located
app.use(express.static("public"));
// when in the parent directory
app.use(express.static(path.join(__dirname, "/public/css")));
app.use(express.static(path.join(__dirname, "/public/js")));

// ejs is internally required by express
app.set("view engine", "ejs");
// to access views directory from parent directory
app.set("views", path.join(__dirname, "/views"));

// server start
app.get("/", (req, res) => {
    res.render("home.ejs");
});

app.get("/hello", (req, res) => {
    res.send("Hello from heaven");
});

// ROLLDICE
app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs", { diceVal });
});

// INSTAGRAM
app.get("/ig/:username", (req, res) => {
    let { username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    // console.log(data);
    if (data) {
        res.render("instagram.ejs", { data });
    } else {
        res.render("error.ejs");
    }
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

