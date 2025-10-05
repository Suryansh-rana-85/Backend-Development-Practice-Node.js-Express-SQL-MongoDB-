const express = require("express");
const app = express();
const port = 8080;

// to get post req data
app.use(express.urlencoded({ extended: true }));  // url-encoded format
app.use(express.json());  // json format

app.listen(port, () => {
    console.log(`listening to port ${port}`);
});

app.get("/register", (req, res) => {
    // data stored in query obj
    let { user, password } = req.query;
    res.send(`Standard GET response. Welcome ${user}!`);
});

app.post("/register", (req, res) => {
    // data stored in body 
    let { user, password } = req.body;
    res.send(`Standard POST response, Welcome ${user}!`);
});