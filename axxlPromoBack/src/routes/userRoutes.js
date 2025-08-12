import express from 'express';
import {  getAllTypes,  getAllUsers} from '../controllers/users.controller.js';
import { generateToken } from '../controllers/utils.controller.js';
import { authMiddlewareRol } from '../security/authMiddleware.js';
const router = express.Router();

router.get("/gettypes", getAllTypes)
router.get("/allusers", authMiddlewareRol("ADMIN"),getAllUsers)
router.post("/createtoken", authMiddlewareRol("ADMIN"), generateToken)
export default router;