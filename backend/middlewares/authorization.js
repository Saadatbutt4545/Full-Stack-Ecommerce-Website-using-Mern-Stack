import jwt from "jsonwebtoken";
import { errorHandler } from "../utils/error.js";

export const authorization = (req, res, next) => {
  const token = req.cookies["Authorization"];

  if (!token) {
    return next(errorHandler("User not logged in", 401));
  }

  const tokenValue = token.split(" ")[1];

  try {
    const decoded = jwt.verify(
      tokenValue,
      process.env.JWT_SECRET_KEY,
      (err) => {
        if (err) {
          return next(errorHandler("Unauthorized", 401));
        }
      }
    );
    req.user = decoded;
    next();
  } catch (error) {
    return next(errorHandler("Unauthorized", 401));
  }
};
