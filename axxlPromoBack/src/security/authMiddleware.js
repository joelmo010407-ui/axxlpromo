import jwt from 'jsonwebtoken';;

export const authMiddleware=(req, res, next)=> {
 const authHeader = req.cookies.token;
  if (!authHeader) return res.status(401).json({ error: 'No token' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    const secret = process.env.JWT_SECRET || 'secretclave';
    const user = jwt.verify(token, secret);
    req.user = user; // aquí agregas la info del usuario a la request
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido' });
  }
}



export const authMiddlewareRol = (requiredRole) => {
  return (req, res, next) => {
 
    const authHeader = req.cookies.token;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader

    if (!token) return res.status(401).json({ error: 'No token' });
    
    try {
      const secret = process.env.JWT_SECRET || 'secretclave';
      const user = jwt.verify(token, secret);

      // Guardar datos del usuario en la request
      req.user = user;
      // Verificar rol si se especifica
      if (requiredRole && user.level !== requiredRole) {
        return res.status(403).json({ error: 'No tienes permisos para acceder' });
      }

      next();
    } catch (err) {
      return res.status(401).json({ error: 'Token inválido' });
    }
  };
};