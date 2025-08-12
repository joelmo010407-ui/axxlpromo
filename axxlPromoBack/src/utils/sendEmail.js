import nodemailer from 'nodemailer';

export const enviarCorreo = async (destinatario, codigo) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.ionos.mx',
    port: 587,
    secure: false,
    auth: {
      user: 'axxlpromo@axxlpromomx.com',
      pass: 'axxlpromomxadimin' // Usa tu contraseña real aquí
    }
  });


  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 30px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 25px;">
        <img src="https://res.cloudinary.com/dyfzsau5l/image/upload/v1755022758/logo_wgtwtr.png" alt="aXXLpromo Logo" style="max-width: 150px;" />
      </div>
      <h2 style="color: #222; text-align: center; margin-bottom: 20px;">Aquí está tu código de verificación</h2>
      <p style="font-size: 16px; color: #333; text-align: center; line-height: 1.5;">
        ¡Hola! Para continuar con tu proceso, usa el siguiente código:
      </p>
      <p style="font-size: 18px; color: #007bff; font-weight: 700; text-align: center; margin: 30px 0;">
        <span style="font-size: 36px; letter-spacing: 4px;">${codigo}</span>
      </p>
      <p style="font-size: 14px; color: #555; text-align: center; margin-top: 10px;">
        Este código es válido solo por <strong>10 minutos</strong>. Si no lo solicitaste, puedes ignorar este mensaje.
      </p>
      <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
      <p style="font-size: 12px; color: #999; text-align: center;">
        Por favor, no respondas a este correo. No monitoreamos esta bandeja de entrada.<br />
        © 2025 aXXLpromo MX. Todos los derechos reservados.
      </p>
    </div>
  `;

  const mailOptions = {
    from: 'aXXLpromo <axxlpromo@axxlpromomx.com>',
    to: destinatario,
    subject: 'Tu código de verificación - aXXLpromo',
    html: htmlContent
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Correo enviado:', info.response);
  } catch (error) {
    console.error('❌ Error al enviar correo:', error);
  }
};

