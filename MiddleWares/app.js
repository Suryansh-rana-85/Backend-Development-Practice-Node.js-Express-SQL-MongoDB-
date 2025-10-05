const express = require("express");
const app = express();
const ExpressError = require('./ExpressError/ExpressError');
 
// // middleware
// app.use((req, res, next) => {
//     console.log("Hi I am 1st middleware");
//     next();
// });

// app.use((req, res, next) => {
//     console.log("Hi I am 2nd middleware");
//     res.send("middleware finished");
// });

app.use("/random", (req, res, next) => {
    console.log("I am only for random");
    next();
});

let checkToken = (req, res, next) => {  
    let { token } = req.query;
    if( token === "giveaccess" ) {
        next();
    } else {
        throw new ExpressError(401, "ACCESS DENIED!"); 
    }
};
app.get("/api", checkToken, (req, res) => {
    res.send("data");
});

app.get("/", (req, res) => {
    console.log("Hi, I am root");
});

app.get("/random", (req, res) =>{
    console.log("this is a random page");
});

// LOGGER 
// // app.use((req, res, next) => {
//     let responseTime = new Date(Date.now()).toString();
//     console.log(req.method, req.hostname, req.path, responseTime);;
//     next();
// });

app.get("/err", (req, res) => {
    abcd = abcd;
});

// // ERROR HANDLING MIDDLEWARES
// app.use((err, req, res, next) => {
//     console.log("-------ERROR 1-------");
//     res.send(err);
// });

// Activity - admin route 
app.use("/admin", (req, res) => {
    throw new ExpressError(403, "Access to Admin is denied");
});

app.use((err, req, res, next) => {
    let { status = 500, message = "Some Error Occured" } = err;
    res.status(status).send(message);
});

// 404
// app.use((req, res, next) => {  
//     res.send("Page not found");
// });

app.listen(8080, () => {
    console.log("server listening to port: 8080");
});

