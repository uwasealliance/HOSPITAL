import express from "express"
import Appointment from "../Appointment.js"

const router = express.Router()

// GET all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
    res.json(appointments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single appointment
router.get("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      })
    }

    res.json(appointment)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ADD appointment
router.post("/", async (req, res) => {
  try {
    const appointment = new Appointment({
      patientName: req.body.patientName,
      doctorName: req.body.doctorName,
      date: req.body.date,
      time: req.body.time,
      status: req.body.status
    })

    const savedAppointment = await appointment.save()

    res.status(201).json(savedAppointment)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE appointment
router.put("/:id", async (req, res) => {
  try {
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedAppointment)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE appointment
router.delete("/:id", async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id)

    res.json({
      message: "Appointment deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router