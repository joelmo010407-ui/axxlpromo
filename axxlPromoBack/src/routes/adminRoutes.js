import express from 'express';
import { createCarrusel, 
    createTour, 
    deleteImage,
    deleteCarrusel,
    deleteTour, 
    updateCarrusel, 
    updateTour
} from '../controllers/admin.controller.js';
import { authMiddlewareRol } from '../security/authMiddleware.js';
const router = express.Router();

router.post('/tours',authMiddlewareRol("ADMIN"), createTour);
router.post('/carrusel',authMiddlewareRol("ADMIN"), createCarrusel);
router.post("/delete/image", authMiddlewareRol("ADMIN"), deleteImage)
router.put("/carrusel/:id", authMiddlewareRol("ADMIN"),updateCarrusel)
router.put("/tours/:id", authMiddlewareRol("ADMIN"),updateTour)
router.delete("/carrusel/:id", authMiddlewareRol("ADMIN"), deleteCarrusel)
router.delete("/tours/:id", authMiddlewareRol("ADMIN"), deleteTour)
export default router;
