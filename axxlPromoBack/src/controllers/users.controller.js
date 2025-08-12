import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient , Type} from '@prisma/client';
import { registerSchema, loginSchema } from '../validators/authValidator.js';
import { generate6DigitToken } from '../utils/generateToken.js';
import { email } from 'zod';
import {enviarCorreo} from "../utils/sendEmail.js"
import { addMinutes, isAfter } from 'date-fns'; // opcional, más limpio
const prisma = new PrismaClient();
import { z } from 'zod';

const JWT_SECRET = process.env.JWT_SECRET || 'secretoseguro123';








export const getAllTypes = async (req, res) => {
  try {
    // Convierte el enum a arreglo
    const types = Object.values(Type);

    // Responde al frontend
    res.json(types);
  } catch (error) {
    console.error("Error al obtener los types:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};



export const getAllUsers = async (req, res) => {
  const userId = req.user.id;
  try {
    const users = await prisma.user.findMany({
      where: {
        id: {
          not: userId,  // Excluye al usuario con este id
        },
      },
      include: { userTypes: true }
    });

    res.status(200).json(users);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
};
