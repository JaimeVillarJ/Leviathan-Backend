// src/routes/auth.ts
import { Router, Request, Response } from 'express';
import { Users } from '../../models/users';
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";
import { pool } from '../../db';
/* 
import speakeasy from "speakeasy";
import { Pool } from 'pg'; 
*/


const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await Users.findAll();
    res.json(users);
  } catch (err) {
    console.error('❌ Error en GET /users:', err);
    res.status(500).json({ mensaje: 'Error al obtener usuariosss' });
  }
});

router.post('/code', async (req: Request, res: Response) => {
  const { username } = req.body;

  try {
    const result = await pool.query(
      'SELECT "two_factor_secret" FROM "Users" WHERE username = $1',
      [username]
    );

    res.json({ data: result.rows });
  } catch (error) {
    console.log("Error al consultar:", (error as Error).message);
    res.status(500).json({ error: "Error al obtener campo de verificación" });
  }
});


router.post('/', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const user = await Users.findOne({ where: { username } });

    if (!user) {
      return res.status(401).json({ mensaje: 'Usuario no encontrado' });
    }

    // 1️⃣ Verificar contraseña
    const savedPassword = user.getDataValue("password");
    const isMatch = await bcrypt.compare(password, savedPassword);

    if (!isMatch) {
      return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
    }

    // 4️⃣ Crear token
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60,
    });

    res.json({
      mensaje: "Login exitoso"
    });

    console.log("Login Token:", token);
    console.log(user.dataValues);

  } catch (err) {
    console.error("❌ Error en login:", err);
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
});


router.post("/logout", (req: Request, res: Response) => {
  res.clearCookie("token");
  res.json({ mensaje: "Sesión cerrada" });
  console.log("Sesión cerrada");
});

export default router;
