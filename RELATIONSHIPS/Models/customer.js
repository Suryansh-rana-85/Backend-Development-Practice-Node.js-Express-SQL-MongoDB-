const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
    .then(() => {console.log("connection successful");})
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
};

// Order Schema
const orderSchema = new Schema({
    item: String,
    price: Number,
});

// Customer Schema
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId, 
            ref: "Order",
        },
    ],
});

// Mongoose Middlewares - PRE
// customerSchema.pre("findOneAndDelete", async () => {
//     console.log("PRE MIDDLEWARE");
// });

// Mongoose Middlewares - POST
customerSchema.post("findOneAndDelete", async (customer) => {
    if(customer.orders.length) {
        let res = await Order.deleteMany({ _id: { $in: customer.orders } });
        console.log(res);
    };
});

// Model 
const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// find a Customer
const findCustomer = async () => { 
    let res = await Customer.find({}).populate("orders"); 
    console.log(res[0]);                   
};

// add a new customer
const addCust = async () => {
    let newCust = new Customer({
        name: "Karan Arjun",
    });

    let newOrder = new Order({
        item: "Burger",
        price: 150,
    });

    newCust.orders.push(newOrder);

    await newOrder.save();
    await newCust.save();

    console.log("added new customer");
};

// delete the customer
const delCust = async () => {
    let data = await Customer.findByIdAndDelete('685148a8e6e15c118369937e');
    console.log(data);
};

// addCust();
delCust();
 nhynhh  
