import { compare } from "bcryptjs";
import User from "../../models/User.model.js";
import { errorHandler } from "../../utils/error.js";
import jwt from "jsonwebtoken";

export const AdminSignIn = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const existingAdmin = await User.findOne({ email });

    if (!existingAdmin) {
      return next(errorHandler("Invaild email or password", 404));
    }

    if (!existingAdmin.admin) {
      return next(errorHandler("Invaild email or password", 404));
    }

    const isPasswordCorrect = await compare(password, existingAdmin.password);
    if (!isPasswordCorrect) {
      return next(errorHandler("Invaild email or password", 404));
    }

    existingAdmin.password = undefined;

    const token = jwt.sign(
      {
        id: existingAdmin._id,
        name: existingAdmin.name,
        email: existingAdmin.email,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "8h",
      }
    );

    res.cookie("Authorization", "Bearer " + token, {
      expires: new Date(Date.now() + 8 * 60 * 60 * 1000),
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: "Admin signed in successfully",
      user: existingAdmin,
    });
  } catch (error) {
    next(error);
  }
};
