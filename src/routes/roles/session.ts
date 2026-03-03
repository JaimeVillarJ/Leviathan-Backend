import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Users } from "../../models/users";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  
    const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ ok: false });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret123"
    ) as { username: string };

    const user = await Users.findOne({
      where: { username: decoded.username },
      attributes: { exclude: ["password"] }
    });

    if (!user) {
      return res.status(401).json({ ok: false });
    }

    return res.json({
      ok: true,
      user: user.dataValues
    });

  } catch {
    return res.status(401).json({ ok: false });
  }
});

export default router;
