import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import path from 'path';
import { fileURLToPath } from 'url';
import userRoutes from "./src/routes/userRoutes.js"
import authRoutes from './src/routes/authRoutes.js';
import adminRoutes from "./src/routes/adminRoutes.js"
import pageRoutes from "./src/routes/pageRoutes.js"
import cookieParser from 'cookie-parser';
const app = express();
app.use(cookieParser());

// Resolver __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas API
app.use('/api/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/admin', adminRoutes);
app.use('/page', pageRoutes);
// Ruta base (opcional)
app.get('/api', (req, res) => {
  res.send('🚀 Servidor AXXLPromo Backend corriendo...');
});


const __dirname = path.resolve();       // necesario en ES Modules
const reactPath = path.join(__dirname, "../axxlpromomx/build");
app.use(express.static(reactPath));

/* ---------- Catch‑all para React Router ---------- */
/* Sirve index.html **solo** si la ruta no es API ni Socket.IO */
app.get(
  /^\/(?!auth|caja|parking|car|movement|ticket|price|schedule|saving|stripe|webhook|socket\.io).*/i,
  (_req, res) => {
    res.sendFile(path.join(reactPath, "index.html"));
  }  
);


// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
