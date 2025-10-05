// // STARTING A SERVER 
const express = require("express");
// // object 
const app = express();
let port = 8080;
app.listen(port, () => {
    // log this message on console
    console.log(`App is listening on port ${port}`);
})

// // Sending a resposnse 
// app.use((req, res) => {
//     console.log("Request recieved");
//     let code = "<h1>Fruits</h1><ul><li>Apple</li><li>Orange</li></ul>";
//     res.send(code);
// });

// // // APP.GET
// app.get("/", (req, res) => {
//     console.log("Request recieved");
//     // res.send("you contacted root path");
//     res.send("Hello i am root");
// })

// app.get("/apple", (req, res) => {
//     // res.send("You contacted apple path");
//     res.send("this is through nodemon");
// });

// app.get("/orange", (req, res) => {
//     res.send("You contacted orange path");
// });
    
// //  WILD-CARD
// // Catch-all route for unmatched paths
// app.get("/:any", (req, res) => {
//     res.send("THIS path does not exist");
// });


// // POST REQ
// app.post("/", (req,res) => {
//     res.send("you sent a post request to root");
// })

// // PATH PARAMETERS
// app.get("/", (req, res) => {
//     res.send("Hello i am root");
// });
// app.get("/:username/:id", (req, res) => {
//     let { username, id } = req.params;
//     console.log(username);
//     // res.send(`Welcome to the page of @${username}`);
//     let code = `<h1>Welcome to the page of @${username}</h1>`
//     res.send(code);
// });


// // QUERY STRINGS 
app.get("/search", (req,res) => {
    let { q } = req.query;
    // if q don't exist
    if(!q) {
        res.send(`<h1>Nothing searched</h1>`);
    }
    res.send(`<h1>search results for query: ${q}</h1>`);
});