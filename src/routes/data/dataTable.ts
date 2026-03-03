import { Router, Request, Response } from "express";
import { pool } from "../../db";

const router = Router();

/* router.get('/', async (req: Request, res: Response) => {
    try {
        const result = await pool.query('SELECT * FROM "Datos"');
        res.json(result.rows);
    } catch (err) {
        console.log("❌ Error al consultar datos:", (err as Error).message);
        res.status(500).send("Error al obtener los datos");
    }
}); */

/* router.get('/', async (req: Request, res: Response) => {
  const { year, month, day, hour } = req.query;

  try {
    const result = await pool.query(`
      SELECT
        to_timestamp(date, 'DD/MM/YYYY HH24:MI') AS date,
        nav
      FROM "Datos"
      WHERE
        ($1::int IS NULL OR EXTRACT(YEAR FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI')) = $1)
        AND ($2::int IS NULL OR EXTRACT(MONTH FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI')) = $2)
        AND ($3::int IS NULL OR EXTRACT(DAY FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI')) = $3)
        AND ($4::int IS NULL OR EXTRACT(HOUR FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI')) = $4)
      ORDER BY date ASC
    `, [
      year ? Number(year) : null,
      month ? Number(month) : null,
      day ? Number(day) : null,
      hour ? Number(hour) : null,
    ]);

    res.json(result.rows);
  } catch (err) {
    console.log("❌ Error al consultar datos:", (err as Error).message);
    res.status(500).send("Error al obtener los datos");
  }
}); */

router.get('/', async (req: Request, res: Response) => {
  const { year, month, day, hour } = req.query;

  try {
    const result = await pool.query(`
      SELECT
        (to_timestamp(date, 'DD/MM/YYYY HH24:MI') AT TIME ZONE 'America/Bogota') AS date,
        nav
      FROM "Datos"
      WHERE
        ($1::int IS NULL OR EXTRACT(YEAR FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI') AT TIME ZONE 'America/Bogota') = $1)
        AND ($2::int IS NULL OR EXTRACT(MONTH FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI') AT TIME ZONE 'America/Bogota') = $2)
        AND ($3::int IS NULL OR EXTRACT(DAY FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI') AT TIME ZONE 'America/Bogota') = $3)
        AND ($4::int IS NULL OR EXTRACT(HOUR FROM to_timestamp(date, 'DD/MM/YYYY HH24:MI') AT TIME ZONE 'America/Bogota') = $4)
      ORDER BY date ASC
    `, [
      year ? Number(year) : null,
      month ? Number(month) : null,
      day ? Number(day) : null,
      hour ? Number(hour) : null,
    ]);

    res.json(result.rows);
  } catch (err) {
    console.log("❌ Error al consultar datos:", (err as Error).message);
    res.status(500).send("Error al obtener los datos");
  }
});

export default router;
