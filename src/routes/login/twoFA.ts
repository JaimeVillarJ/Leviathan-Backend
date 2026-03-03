import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import { Router } from 'express';
import { Users } from '../../models/users';
import { encrypt } from '../../utils/crypto';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ mensaje: "Falta el username" });
    }

    // Generar secret base32
    const secret = authenticator.generateSecret();

    // Crear URL para Google Authenticator
    const otpauth = authenticator.keyuri(username, "TuApp", secret);

    // Crear QR en base64
    const qrImageUrl = await QRCode.toDataURL(otpauth);

    // Cifrar secret
    const encryptedSecret = encrypt(secret);

    // Guardar secret cifrado en BD
    await Users.update(
      { 
        two_factor_secret: encryptedSecret,
        two_factor_enabled: true 
      },
      { where: { username } }
    );

    return res.json({
      mensaje: "2FA activado correctamente",
      qr: qrImageUrl,
      secret  // Puedes quitarlo si no deseas mostrarlo en el JSON
    });

  } catch (error) {
    console.error("Error en 2FA setup:", error);
    return res.status(500).json({ mensaje: "Error interno" });
  }
});

export default router;
