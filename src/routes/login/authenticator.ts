import { Router, Request, Response } from 'express';
import { Users } from '../../models/users';
import speakeasy from "speakeasy";
import { decrypt } from "../../utils/crypto";

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  const { username, code } = req.body;

  try {
    const user = await Users.findOne({ where: { username } });

    if (!user) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    const is2FAEnabled = user.getDataValue("two_factor_enable");
    const encryptedSecret = user.getDataValue("two_factor_secret");

    if (is2FAEnabled) {

      if (!code || !/^\d{6}$/.test(code.trim())) {
        return res.status(400).json({ mensaje: "Debe ingresar un código válido de 6 dígitos" });
      }

      // Recuperar secret original
      const secret = decrypt(String(encryptedSecret));

      const isValid2FA = speakeasy.totp.verify({
        secret,
        encoding: "base32",
        token: code,
        window: 1,
      });

      if (!isValid2FA) {
        return res.status(401).json({ mensaje: "Código 2FA incorrecto" });
      }

      return res.json({ mensaje: "Código 2FA válido" });
    }

    console.log(">>>" + is2FAEnabled);

    return res.json({ mensaje: "Login sin 2FA" });
    
    

  } catch (err) {
    console.error("❌ Error en login:", err);
    return res.status(500).json({ mensaje: "Error en el servidor" });
  }
});

export default router;
