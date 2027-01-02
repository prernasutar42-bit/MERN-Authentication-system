import 'dotenv/config';
import express from 'express';

// Import controller
import { signup, login } from '../Controllers/AuthController.js';

// Import validation middleware
import { signupValidation, loginValidation } from '../Middlewares/Validation.js';

const router = express.Router();

router.post('/login', loginValidation, login);
router.post('/SignUp', signupValidation, signup);

export default router;
