import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Correo inválido"),
  password: z.string()
    .min(8, "La contraseña debe tener mínimo 8 caracteres")
    .regex(/[a-zA-Z]/, "La contraseña debe contener letras")
    .regex(/[0-9]/, "La contraseña debe contener números"),
  token:z.string(),
  types: z.array(z.string()).min(1, "Debes seleccionar al menos un tipo")
});

export const loginSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});


export const carruselValidator = z.object({
  urlimage: z.string().url(),
  imagenid:z.string(),
  colorbutton: z.string().min(1),
  txtbutton: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  path: z.string().optional()
});

export const toursValidator = z.object({
  name: z.string().min(1),
  urlimage: z.string().url(),
  imagenid:z.string(),
  highlights: z.any(), // si quieres validar JSON más específico, dime
  description: z.string().min(1),
});

export const carruselUpdate=carruselValidator.partial()
export const tourUpdate=toursValidator.partial()