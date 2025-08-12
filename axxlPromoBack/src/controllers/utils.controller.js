import bcrypt from 'bcrypt';
import { PrismaClient , Type} from '@prisma/client';
import { generarToken } from '../utils/generateToken.js'; 
const prisma = new PrismaClient();


export const generateToken = async (req, res) => {
  console.log("Generando token")
  const { level, password } = req.body;
  const userId = req.user.id;
  const user=await prisma.user.findUnique({where:{id:userId}})
  const passwordHash=user.password
  if (!level || !password) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  // Compara la contraseña enviada con el hash almacenado del usuario logueado
  const match = await bcrypt.compare(password,passwordHash);

  if (!match) {
    return res.status(401).json({ error: "Contraseña incorrecta" });
  }

  // Si la contraseña es correcta, generas token:
  const token = generarToken()
  await prisma.adminToken.create({
    data:{
        token,
        level
    }
  })

  return res.json({ token });
};
