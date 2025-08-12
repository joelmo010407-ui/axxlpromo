import express from 'express';
import { register, login,validateAccount, createToken, authMe} from '../controllers/auth.controller.js';
import { authMiddlewareRol } from '../security/authMiddleware.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post("/verify",validateAccount)
router.post("/resend-token",createToken)
router.get("/me", authMe)

export default router;
