import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../User.js"

const router = express.Router()

router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password")
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post("/register", async (req, res) => {
  try {
    const { fullname, email, password, role } = req.body

    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ message: "This email is already in use!" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
      fullname,
      email,
      password: hashedPassword,
      role: role || 'user'
    })

    const savedUser = await user.save()

    const userResponse = savedUser.toObject()
    delete userResponse.password

    res.status(201).json(userResponse)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({
        message: "No user found with this email!"
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password!"
      })
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      "secretkey", 
      {
        expiresIn: "1d"
      }
    )

    const userResponse = user.toObject()
    delete userResponse.password

    res.json({
      token,
      user: userResponse
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id)
    
    if (!deletedUser) {
      return res.status(404).json({ message: "User to delete not found!" })
    }

    res.json({
      message: "User deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router