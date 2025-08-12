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

export const createMenu=()=>{
    
}