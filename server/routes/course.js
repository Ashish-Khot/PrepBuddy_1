import express from 'express';
import { getCourses, getCourseById, updateProgress, postComment } from '../controllers/courseController.js';

const router = express.Router();

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/:id/progress', updateProgress);
router.post('/:id/comment', postComment);

export default router;
