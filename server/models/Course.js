import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: String,
  type: { type: String, enum: ['video', 'quiz', 'lab'], default: 'video' },
  videoUrl: String,
  duration: String,
  description: String,
  quiz: [{ question: String, options: [String], answer: String }],
  isCompleted: { type: Boolean, default: false }
});

const moduleSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema({
  name: String,
  code: String,
  description: String,
  instructor: String,
  color: String,
  icon: String,
  duration: String,
  students: Number,
  rating: Number,
  modules: [moduleSchema],
  resources: [{ name: String, url: String }],
  assignments: [{ name: String, url: String }],
  discussion: [{ user: String, comment: String, date: Date }],
  gameLevels: [{ level: Number, task: String, unlocked: Boolean }]
});

export default mongoose.model('Course', courseSchema);
