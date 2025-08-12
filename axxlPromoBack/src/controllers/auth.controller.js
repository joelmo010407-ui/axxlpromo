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

export const register = async (req, res) => {
  try {
    console.log('Body recibido:', req.body);

    const { name, email, password, token, types } = registerSchema.parse(req.body);
    console.log('Datos validados:', { name, email, password });

    // Buscamos el token admin y obtenemos el nivel
    const tokenAdminRecord = await prisma.adminToken.findUnique({
      where: { token },
      select: { level: true }
    });
    console.log(tokenAdminRecord.level)
    if (!tokenAdminRecord || !tokenAdminRecord.level) {
      return res.status(400).json({ message: 'Token inválido o nivel no autorizado' });
    }

    const level = tokenAdminRecord.level;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      console.log('Correo ya registrado:', email);
      return res.status(400).json({ message: 'Correo ya registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const code6 = generate6DigitToken();

    // Transacción
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { name, email, password: hashedPassword, level },
      });
      if(level!="ADMIN"){  await Promise.all(
        types.map(type =>
          tx.userType.create({
            data: { userId: user.id, type: type },
          })
        )
      );
}
    
      // Marcar token como usado si no es ADMIN
      if (level !== 'ADMIN') {
        await tx.adminToken.update({
          where: { token },
          data: { used: true },
        });
      }

      await tx.tokensemail.create({
        data: { email, token: code6 },
      });
    });

    // Enviar correo fuera de la transacción
    try {
      await enviarCorreo(email, code6);
      console.log('Correo enviado a:', email);
    } catch (mailError) {
      console.error('Error enviando correo:', mailError);
    }

    res.status(201).json({ message: 'Usuario registrado correctamente' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.log('Error de validación Zod:', error.errors);
      return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
    }
    console.error('Error inesperado en register:', error);
    res.status(500).json({ message: 'Error al registrar' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Usuario no encontrado' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: user.id, level: user.level },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Guardar el token en una cookie segura
    res.cookie("token", token, {
      httpOnly: true,       // No accesible por JS en el navegador
      secure: process.env.NODE_ENV === "production", // Solo HTTPS en producción
      sameSite: "strict",   // Evita envío cruzado
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 días
    });

    res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        level: user.level
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
    }
    res.status(500).json({ message: 'Error al iniciar sesión', error });
  }
};



export const validateAccount = async (req, res) => {
  try {
    const { email, token } = req.body;
    console.log(req.body);

    const tokenDB = await prisma.tokensemail.findFirst({ where: { email } });
    if (!tokenDB) {
      return res.status(404).json({ error: 'Token no encontrado' });
    }

    const now = new Date();
    const expirationTime = addMinutes(tokenDB.createdAt, 10);

    if (isAfter(now, expirationTime)) {
      return res.status(400).json({ error: 'El token ha expirado' ,state:0});
    }

    if (Number(token) !== tokenDB.token) {
      return res.status(400).json({ error: 'Token incorrecto' });
    }

    await prisma.user.update({
      where: { email },
      data: { verify: true }, // campo de verificación
    });

    await prisma.tokensemail.deleteMany({ where: { email } });

    return res.json({ message: 'Cuenta validada exitosamente' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};




export const createToken = async (req, res) => {
  const {email}=req.body
  const token = generate6DigitToken(); // ✅ Correcto

  await prisma.tokensemail.delete({ where: { email }, });

  await prisma.tokensemail.create({
    data: { email, token },
  });

  await enviarCorreo(email, token); // También agrégale await
};




export const authMe =async(req, res) => {
  try {
    const token = req.cookies.token;  // asumiendo que usas cookie-parser

    if (!token) {
      return res.status(401).json({ message: 'No autenticado' });
    }

    // Verificamos token
    const decoded = jwt.verify(token, JWT_SECRET);

    // decoded tiene { id, level, iat, exp } según tu token

    // Puedes consultar usuario en base de datos con decoded.id para info extra si quieres,
    // o devolver directamente lo que tienes en token si suficiente:
    const types=await prisma.userType.findMany({where:{userId:decoded.id}})
    return res.status(200).json({
      id: decoded.id,
      level: decoded.level,
      types
      // agrega más campos si quieres
    });
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};