const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  date: String,
  time: String,
});

module.exports = mongoose.model("Reservation", reservationSchema);