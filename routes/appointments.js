const express = require("express");
const router = express.Router();
const { Pool } = require("pg");
require("dotenv").config();

// Create pool directly
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Create appointments table
pool.query(`
  CREATE TABLE IF NOT EXISTS appointments (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(100),
    doctor VARCHAR(100) NOT NULL,
    specialty VARCHAR(100),
    date VARCHAR(50) NOT NULL,
    slot VARCHAR(50) NOT NULL,
    patient VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    fee VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
  )
`).then(() => console.log("Appointments table ready ✅"))
  .catch(err => console.log(err));

// Book appointment
router.post("/book", async (req, res) => {
  try {
    const { 
      userId, doctor, specialty, 
      date, slot, patient, phone, fee 
    } = req.body;
    const result = await pool.query(
      `INSERT INTO appointments 
       (user_id, doctor, specialty, date, slot, patient, phone, fee)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [userId, doctor, specialty, date, slot, patient, phone, fee]
    );
    res.json({ 
      success: true, 
      appointment: result.rows[0] 
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get appointments
router.get("/:userId", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM appointments WHERE user_id = $1",
      [req.params.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;