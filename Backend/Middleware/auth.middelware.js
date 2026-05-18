import jwt from "jsonwebtoken";
import { User } from "../Models/index.js";
import dotenv from "dotenv";

dotenv.config();

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "jalsjflasdifaldjfasjdflasdfasljfasfjasfasdf"
    );
    const user = await User.findByPk(decoded.user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};