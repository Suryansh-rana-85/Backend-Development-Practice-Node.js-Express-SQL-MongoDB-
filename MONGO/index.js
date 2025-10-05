const mongoose = require('mongoose');

main()
    .then((res) => {
        console.log("connection successful");
    })
    .catch((err) => console.log(err));

// to create a connection 
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

// Set a collection - userSchema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

// Create a model || User - model, "User" - collection
const User = mongoose.model("User", userSchema);


// // FIND

// User.findById("684672454534bb3a32c2f734")
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });


// DELETE

// User.deleteOne( {name: "Adam"} )
//     .then((res) =>{
//         console.log(res)
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// User.deleteMany({age: {$lt: 30}})
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// // findOneAndDelete
// User.findOneAndDelete({ email: 'Adam@yahoo.in' }, { new: true })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// User.findByIdAndDelete({ _id: '684685ce2a750537fe0f0fe3' }, { new: true })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
// });


// // UPDATE

// User.updateMany({ age: { $gte: 48 } }, { age: 30 })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// // FINDONEANDUPDATE - returns object

// User.findOneAndUpdate({ name: "Adam" }, { age: 42 }, { new: true })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });





// // INSERT ONE

// const user1 = new User({
//     name: "Adam",
//     email: "Adam@yahoo.in",
//     age: 48
// });

// const user2 = new User({
//     name: "Eve",
//     email: "Eve@yahoo.in",
//     age: 48
// });


// user1.save();

// user2
//     .save()
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// // // INSERT MULTIPLE

// User.insertMany([
//     {
//         name: "kamal",
//         email: "kamal@gmail.com",
//         age: 27
//     },
//     {
//         name: "rohit",
//         email: "rohit@yahoo.in",
//         age: 25
//     },
//     {
//         name: "kapil",
//         email: "kapil@yahoo.in",
//         age: 29
//     }
// ]).then((data) => {
//     console.log(data);
// });

