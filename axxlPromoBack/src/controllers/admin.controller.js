
import { PrismaClient , Type} from '@prisma/client';
import { carruselValidator, toursValidator , carruselUpdate, tourUpdate} from '../validators/authValidator.js';
const prisma = new PrismaClient();
import { z } from 'zod';
import cloudinary from "../utils/cloudinaryConfig.js"
export const createCarrusel = async (req, res) => {
  console.log("Creando carrusel - inicio");
  try {
    console.log("Datos recibidos:", req.body);

    const validatedData = carruselValidator.parse(req.body);
    console.log("Datos validados:", validatedData);

    const carrusel = await prisma.carrusel.create({
      data: validatedData,
    });

    console.log("Carrusel creado:", carrusel);
    res.status(201).json(carrusel);
  } catch (error) {
    console.error("Error en createCarrusel:", error);

    if (error instanceof Error && "errors" in error) {
      console.log("Error de validación Zod:", error.errors);
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ error: "Error creando carrusel" });
  }
};

export const createTour = async (req,res) => {
  try {
    const validatedData = toursValidator.parse(req.body);

    const tour = await prisma.tours.create({
      data: validatedData,
    });

    res.status(201).json(tour);
  } catch (error) {
    if (error instanceof Error && "errors" in error) {
      // error de validación zod
      return res.status(400).json({ errors: (error).errors });
    }
    res.status(500).json({ error: "Error creando tour" });
  }
};




export const deleteImage=async (req, res) => {
  const { public_id } = req.body;

  if (!public_id) {
    return res.status(400).json({ error: "public_id es requerido" });
  }

  try {
    const result = await cloudinary.uploader.destroy(public_id);
    if (result.result === "ok") {
      return res.json({ message: "Imagen borrada correctamente" });
    } else {
      return res.status(400).json({ error: "No se pudo borrar la imagen", result });
    }
  } catch (error) {
    console.error("Error borrando imagen en Cloudinary:", error);
    return res.status(500).json({ error: "Error del servidor" });
  }
};



// DELETE Carrusel
export const deleteCarrusel = async (req, res) => {
  const { id } = req.params;

  try {
    // Primero verificar que exista
    const exists = await prisma.carrusel.findUnique({ where: { id: Number(id) } });
    if (!exists) return res.status(404).json({ error: "Carrusel no encontrado" });

    await prisma.carrusel.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Carrusel eliminado correctamente" });
  } catch (error) {
    console.error("Error eliminando carrusel:", error);
    res.status(500).json({ error: "Error eliminando carrusel" });
  }
};

// DELETE Tour
export const deleteTour = async (req, res) => {
  const { id } = req.params;

  try {
    const exists = await prisma.tours.findUnique({ where: { id: Number(id) } });
    if (!exists) return res.status(404).json({ error: "Tour no encontrado" });

    await prisma.tours.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Tour eliminado correctamente" });
  } catch (error) {
    console.error("Error eliminando tour:", error);
    res.status(500).json({ error: "Error eliminando tour" });
  }
};

// UPDATE Carrusel
export const updateCarrusel = async (req, res) => {
  const { id } = req.params;
  try {
    // Validar datos (sin id)
    const validatedData = carruselUpdate.parse(req.body);

    const exists = await prisma.carrusel.findUnique({ where: { id: Number(id) } });
    if (!exists) return res.status(404).json({ error: "Carrusel no encontrado" });

    const updated = await prisma.carrusel.update({
      where: { id: Number(id) },
      data: validatedData,
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error actualizando carrusel:", error);

    if (error instanceof Error && "errors" in error) {
      return res.status(400).json({ errors: error.errors });
    }

    res.status(500).json({ error: "Error actualizando carrusel" });
  }
};

// UPDATE Tour
export const updateTour = async (req, res) => {
  const { id } = req.params;
  try {
    const validatedData = tourUpdate.parse(req.body);

    const exists = await prisma.tours.findUnique({ where: { id: Number(id) } });
    if (!exists) return res.status(404).json({ error: "Tour no encontrado" });

    const updated = await prisma.tours.update({
      where: { id: Number(id) },
      data: validatedData,
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error actualizando tour:", error);

    if (error instanceof Error && "errors" in error) {
      return res.status(400).json({ errors: error.errors });
    }

    res.status(500).json({ error: "Error actualizando tour" });
  }
};
