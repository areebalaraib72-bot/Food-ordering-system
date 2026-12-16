const express = require("express"); // importing express
const Order = require("../models/Order"); // import order model

const router = express.Router(); // create router

// Customer ka new order receive aur save karna
router.post("/", async (req, res) => {
    try {
        const newOrder = new Order(req.body); // Request data se order banana
        await newOrder.save(); // save order in mongoDB

        res.status(201).json({ // send success response

            success: true, // Request successful
            message: "Order placed successfully!", // Success message

            order: newOrder // return saved order
        });
    } catch (error) {
        res.status(500).json({ // send error response

            success: false, // Request fail h
            message: error.message // Error  details
        });
    }
});

// Database se tamam orders hasil karna
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find(); // MongoDB se orders lena
        res.json(orders); // Orders return karna
    } catch (error) {
        res.status(500).json({ message: error.message }); // Error return karna
    }
});

module.exports = router; // Router export karna