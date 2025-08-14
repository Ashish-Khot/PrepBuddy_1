import express from 'express';
import { registerUser, loginUser, getUserProfile, updateProfilePic, updateUserProfile } from '../controllers/userController.js';
router.put('/profile/:id', updateUserProfile);

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get('/profile/:id', getUserProfile);
router.put('/profile/:id/picture', updateProfilePic);

export default router;
