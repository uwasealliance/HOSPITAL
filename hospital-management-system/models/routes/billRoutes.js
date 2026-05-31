import express from "express"
import Bill from "../Bill.js"

const router = express.Router()

// GET all bills
router.get("/", async (req, res) => {
  try {
    const bills = await Bill.find()
    res.json(bills)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single bill
router.get("/:id", async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)

    if (!bill) {
      return res.status(404).json({
        message: "Bill not found"
      })
    }

    res.json(bill)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ADD bill
router.post("/", async (req, res) => {
  try {
    const bill = new Bill({
      patientName: req.body.patientName,
      treatment: req.body.treatment,
      amount: req.body.amount,
      paymentStatus: req.body.paymentStatus
    })

    const savedBill = await bill.save()

    res.status(201).json(savedBill)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE bill
router.put("/:id", async (req, res) => {
  try {
    const updatedBill = await Bill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedBill)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE bill
router.delete("/:id", async (req, res) => {
  try {
    await Bill.findByIdAndDelete(req.params.id)

    res.json({
      message: "Bill deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router