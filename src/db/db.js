const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("MongoDB Connected Succesfully");
    })
    .catch((error) => {
      console.error("MongoDB Connection Failed :", error);
    });
}

module.exports = connectDB;