import express from 'express';
import { getCarrusel, getTours } from '../controllers/page.controller.js';
import { authMiddlewareRol } from '../security/authMiddleware.js';
const router = express.Router();

router.get("/carrusel", getCarrusel)
router.get("/tours", getTours)


export default router;