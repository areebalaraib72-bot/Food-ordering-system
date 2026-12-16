const express = require("express"); // Express package import

const mongoose = require("mongoose"); // MongoDB connection ke liye

const dotenv = require("dotenv"); // .env file ki settings read karne ke liye

const cors = require("cors"); // Frontend requests allow karne ke liye

const orderRoutes = require("./routes/orderRoutes"); // Order routes import karna


dotenv.config(); // .env ki settings load karna

const app = express(); // Express application create karna

app.use(cors()); // Frontend aur backend ke darmiyan requests allow karna
app.use(express.json()); // JSON data receive karna
app.use("/api/orders", orderRoutes); // Order APIs ko server ke saath connect karna

const PORT = process.env.PORT || 5001; // Server ka port set karna

mongoose.connect(process.env.MONGO_URI) // MongoDB se connection banana
    .then(() => { // Connection successful hone par
        console.log("MongoDB Connected Successfully!"); // Success message
        app.listen(PORT, () => { // Server start karna
            console.log(`Server running on port ${PORT}`); // Server message
        }); // Server start ka block close
    }) // Successful connection block close
    .catch((error) => { // Connection fail hone par
        console.log("MongoDB Error:", error.message); // Error show karna
    }); // Error block close