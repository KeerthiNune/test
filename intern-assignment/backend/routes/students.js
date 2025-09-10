import express from 'express'
import Student from '../models/Student.js'
import authMiddleware from '../middleware/auth.js'
import roleMiddleware from '../middleware/role.js'

const router = express.Router()

// Admin: View all students
router.get('/', authMiddleware, roleMiddleware('Admin'), async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

// Admin: Add student
router.post('/', authMiddleware, roleMiddleware('Admin'), async (req, res) => {
  const student = await Student.create(req.body)
  res.json(student)
})

// Admin: Edit student
router.put('/:id', authMiddleware, roleMiddleware('Admin'), async (req, res) => {
  const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})

// Admin: Delete student
router.delete('/:id', authMiddleware, roleMiddleware('Admin'), async (req, res) => {
  await Student.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

// Student: View own profile
router.get('/me', authMiddleware, roleMiddleware('Student'), async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.user.email })
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch student' })
  }
})

// Student: Update own profile
router.put('/me', authMiddleware, roleMiddleware('Student'), async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate({ email: req.user.email }, req.body, { new: true })
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to update profile' })
  }
})

export default router
