import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ auth: false });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret123"
    );

    return res.json({ auth: true, user: decoded });
  } catch (error) {
    return res.status(401).json({ auth: false });
  }
});

export default router;
