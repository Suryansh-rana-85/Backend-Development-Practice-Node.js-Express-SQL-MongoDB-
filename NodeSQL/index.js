const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require('method-override');
const {v4: uuidv4} = require('uuid');


app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

app.use(express.static(path.join(__dirname, 'public')));


// get a random user
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};


// Create the connection to database using mysql2
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: "rana1720"
});


// GET ROUTE - shows total number of users 
app.get("/", (req, res) => {
  let q = 'SELECT count(*) FROM user';
  try {
    connection.query(q, (err, result) => {
    if(err) throw err;
    console.log(result);
    let count = result[0]["count(*)"];
    res.render("home.ejs", { count });
  });
  } catch(err) {
    console.log(err);
    res.send("some error in db");
  }
});


// ROUTE - SHOW all users
app.get("/user", (req, res) => {
  let q = 'SELECT * FROM user';
  try {
    connection.query(q, (err, users) => {
    if(err) throw err;
    res.render("showusers.ejs", { users });
  });
  } catch(err) {
    console.log(err);
    res.send("some error in db");
  }
});


// EDIT USER ROUTE
app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;

  try {
    connection.query(q, (err, result) => {
    if(err) throw err;
    let user = result[0];
    res.render("edit.ejs", { user });
  });
  } catch(err) {
    console.log(err);
    res.send("some error in db");
  }
});
// UPDATE - ROUTE
app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let { password: formPass, username: newUserName } = req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];

      if (formPass != user.password) {
        res.send("Wrong Password");
      } else {
        let q2 = `UPDATE user SET username='${newUserName}' WHERE id='${id}'`;

        connection.query(q2, (err, result) => {
          if (err) throw err;
          res.redirect("/user");
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.send("some error in db");
  }
});


// ADD a new user to the database 
// serve the form for adding new user
app.get("/user/new", (req, res) => { 
  res.render("new.ejs");
});
// post the new user data 
app.post("/user/new", (req, res) => { 
  let id = uuidv4();
  let { username, email, password } = req.body;
  let q = `INSERT INTO user (id, username, email, password) VALUES ('${id}', '${username}', '${email}', '${password}')`;
  try {
    connection.query(q, (err, result) => {
    if(err) throw err;
    res.redirect("/user");
  });
  } catch(err) {
    res.send("some error occured in db");
  }  
});


// DELETE A USER ENRTY
app.get("/user/:id/delete", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("delete.ejs", { user });
    });
  } catch (err) {
    res.send("some error with DB");
  }
});

app.delete("/user/:id/", (req, res) => {
  let { id } = req.params;
  let { password } = req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];

      if (user.password != password) {
        res.send("WRONG Password entered!");
      } else {
        let q2 = `DELETE FROM user WHERE id='${id}'`; //Query to Delete
        connection.query(q2, (err, result) => {
          if (err) throw err;
          else {
            console.log(result);
            console.log("deleted!");
            res.redirect("/user");
          }
        });
      }
    });
  } catch (err) {
    res.send("some error with DB");
  }
});


app.listen("8080", () => {
  console.log(`server is listening to port 8080`);
});





// for connecting mysql in terminal
// "/c/Program Files/MySQL/MySQL Server 8.0/bin/mysql.exe" -u root -p
 
// to run schema.sql file in MySQL server
// source C:\Users\ranas\OneDrive\Desktop\Apna College\Web Development\BackEnd\NodeSQL\schema.sql
