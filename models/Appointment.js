const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true 
  },
  doctor: { 
    type: String, 
    required: true 
  },
  specialty: { 
    type: String 
  },
  date: { 
    type: String, 
    required: true 
  },
  slot: { 
    type: String, 
    required: true 
  },
  patient: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String 
  },
  fee: { 
    type: String 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model(
  "Appointment", 
  AppointmentSchema
);
