import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
  name: {type: String, required: true},
  email: {type: String, required: true},
  course: {type: String, required: true},
  enrollmentDate: {type: Date, default: Date.now},
})

export default mongoose.model('Student', studentSchema)
