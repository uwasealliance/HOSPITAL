import express from "express"
import Department from "../Department.js"

const router = express.Router()

// GET all departments
router.get("/", async (req, res) => {
  try {
    const departments = await Department.find()
    res.json(departments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single department
router.get("/:id", async (req, res) => {
  try {
    const department = await Department.findById(req.params.id)

    if (!department) {
      return res.status(404).json({
        message: "Department not found"
      })
    }

    res.json(department)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ADD department
router.post("/", async (req, res) => {
  try {
    const department = new Department({
      departmentName: req.body.departmentName,
      headOfDepartment: req.body.headOfDepartment
    })

    const savedDepartment = await department.save()

    res.status(201).json(savedDepartment)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE department
router.put("/:id", async (req, res) => {
  try {
    const updatedDepartment = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedDepartment)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE department
router.delete("/:id", async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id)

    res.json({
      message: "Department deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router