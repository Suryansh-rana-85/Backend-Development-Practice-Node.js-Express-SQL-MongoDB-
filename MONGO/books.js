const mongoose = require('mongoose');

main()
    .then((res) => {
        console.log("connection successful");
    })
    .catch((err) => console.log(err));

// amazon database
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
};

// build a schema
const bookSchema = new mongoose.Schema({
    title: {    
        type: String,
        required: true,
        maxLength: 20,
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min: [1, "PLease enter a valid price"], // built-in validator 
    },
    discount: {
        type: Number,
        default: 0,
    },
    // category: ["fiction", "non-fiction"], // enum
    genre: [String], 
});

const Book = mongoose.model("Book", bookSchema);

// schema rules only applied at time of insertion, not at time of updation
Book.findByIdAndUpdate('6846dd1d2db42290ac046214', {price: -100})
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err); 
});

// to apply rules of schema at update time 
Book.findByIdAndUpdate('6846dd1d2db42290ac046214', {price: -100}, {runValidators: true})
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err.errors.price.message); // Handling errors in Scehma validation 
});

// let book1 = new Book({
//     title: "Gone Girl",
//     // price: "-10",
//     genre:  ["comics", "superheroes", "fiction"],
// });
// book1.save()
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);   
// });