const mongoose = require("mongoose"); // import mongoose

const orderSchema = new mongoose.Schema({ // define the structure of order
    customerName: { type: String,
         required: true },
    phone: { type: String,
         required: true }, 
    address: { type: String,
         required: true }, 
    items: [ // food items in order
        {
            foodName: { type: String,
                 required: true }, 
            quantity: { type: Number,
                 required: true }, 
            price: { type: Number,
                 required: true } 
        }
    ],
    totalAmount: { type: Number,
         required: true },
    status: { type: String,
         default: "Pending" } 
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema); //export order model