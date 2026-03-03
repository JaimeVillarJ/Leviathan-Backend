import { Router, Request, Response } from "express";
import nodemailer from "nodemailer";

const router = Router();

// Aquí se guardarán temporalmente los códigos.
// En producción deberías usar Redis o una base de datos.
const codigos: Record<string, string> = {};

function generarCodigo(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Configurar el transporte de correo
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// --- ENVIAR CÓDIGO ---
router.post("/enviar-codigo", async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ ok: false, mensaje: "Falta el email" });
  }

  const codigo = generarCodigo();
  codigos[email] = codigo;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Código de verificación",
      text: `Tu código es: ${codigo}`,
    });

    res.json({ ok: true, mensaje: "Código enviado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: "Error al enviar el correo" });
  }
});

// --- VERIFICAR CÓDIGO ---
router.post("/verificar-codigo", (req: Request, res: Response) => {
  const { email, codigo } = req.body;

  if (!email || !codigo) {
    return res.status(400).json({ ok: false, mensaje: "Faltan datos" });
  }

  if (codigos[email] === codigo) {
    return res.json({ ok: true, mensaje: "Código verificado correctamente" });
  }

  res.status(400).json({ ok: false, mensaje: "Código incorrecto" });
});

export default router;
