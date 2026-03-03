// src/routes/auth.ts
import { Router, Request, Response } from 'express';
import { pool } from '../../db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const { username, password, category } = req.body;

    if (!username || !password || !category) {
      return res.status(400).json({ error: "Faltan campos por llenar" });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO "Users" (username, password, category) VALUES ($1, $2, $3) RETURNING *',
      [username, hashedPassword, category]
    );

    // Crear JWT
    const token = jwt.sign(
      { id: result.rows[0].id, username },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1h" }
    );

    res.status(201).json({
      user: result.rows[0],
      token
    });

  } catch (err) {
    console.error('❌ Error en POST /register:', (err as Error).message);
    res.status(500).send('Error al insertar el usuario');
  }
});


export default router;