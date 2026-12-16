const mongoose = require("mongoose"); // Mongoose import karna

const foodSchema = new mongoose.Schema({ // define food structure
    name: 
    { type: String,
       required: true },

     price:
      { type: Number,
         required: true }, 
    image:
     { type: String,
       required: true }, 
    description:
     { type: String,
       required: true } // Food's details
});

module.exports = mongoose.model("Food", foodSchema); // export food model