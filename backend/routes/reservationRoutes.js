const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// POST reservation
router.post("/reserve", async (req, res) => {
  try {
    const data = new Reservation(req.body);
    await data.save();
    res.status(200).json({ message: "Reservation saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving reservation" });
  }
});

module.exports = router;