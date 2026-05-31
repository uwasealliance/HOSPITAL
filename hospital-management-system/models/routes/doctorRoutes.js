import express from "express"
import Doctor from "../Doctor.js"

const router = express.Router()

// GET all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find()
    res.json(doctors)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single doctor
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      })
    }

    res.json(doctor)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ADD doctor
router.post("/", async (req, res) => {
  try {
    const doctor = new Doctor({
      fullname: req.body.fullname,
      department: req.body.department,
      specialization: req.body.specialization,
      phone: req.body.phone,
      salary: req.body.salary
    })

    const savedDoctor = await doctor.save()

    res.status(201).json(savedDoctor)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE doctor
router.put("/:id", async (req, res) => {
  try {
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedDoctor)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE doctor
router.delete("/:id", async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id)

    res.json({
      message: "Doctor deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router