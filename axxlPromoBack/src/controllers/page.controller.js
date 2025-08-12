import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient , Type} from '@prisma/client';
import { carruselValidator, toursValidator } from '../validators/authValidator.js';
import { generate6DigitToken } from '../utils/generateToken.js';
import { email } from 'zod';
import {enviarCorreo} from "../utils/sendEmail.js"
import { addMinutes, isAfter } from 'date-fns'; // opcional, más limpio
const prisma = new PrismaClient();
import { z } from 'zod';


export const getCarrusel = async (req, res) => {
  console.log("Obteniendo carruseles - inicio");
  try {
    const carruseles = await prisma.carrusel.findMany();
    console.log("Carruseles obtenidos:", carruseles.length);
    res.status(200).json(carruseles);
  } catch (error) {
    console.error("Error en getCarrusel:", error);
    res.status(500).json({ error: "Error obteniendo carruseles" });
  }
};

export const getTours = async (req, res) => {
  console.log("Obteniendo tours - inicio");
  try {
    const tours = await prisma.tours.findMany();
    console.log("Tours obtenidos:", tours.length);
    res.status(200).json(tours);
  } catch (error) {
    console.error("Error en getTours:", error);
    res.status(500).json({ error: "Error obteniendo tours" });
  }
};