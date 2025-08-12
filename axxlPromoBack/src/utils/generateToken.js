import crypto from 'crypto';

export function generate6DigitToken() {
  const buffer = crypto.randomBytes(4);
  const number = buffer.readUInt32BE(0) % 900000 + 100000; // rango [100000, 999999]
  return number;
}

export const generarToken=()=> {
  return crypto.randomBytes(32).toString('hex');
}