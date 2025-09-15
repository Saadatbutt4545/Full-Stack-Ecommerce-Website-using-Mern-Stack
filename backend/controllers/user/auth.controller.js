import User from "../../models/User.model.js";
import { errorHandler } from "../../utils/error.js";
import jwt from "jsonwebtoken";
import { compare, hash } from "bcryptjs";

export const SignUp = async (req, res, next) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      next(errorHandler("User already exists", 400));
    }

    const hashedPassword = await hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();
    user.password = undefined;

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "8h",
      }
    );

    res.cookie("Authorization", "Bearer " + token, {
      expires: new Date(Date.now() + 8 * 60 * 60 * 1000),
      httpOnly: true,
      // sameSite: "none",
      // secure:true,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: user,
    });
  } catch (error) {
    next(error);
  }
};

export const SignIn = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return next(errorHandler("Invaild email or password", 404));
    }

    const isPasswordCorrect = await compare(password, existingUser.password);
    if (!isPasswordCorrect) {
      return next(errorHandler("Invaild email or password", 404));
    }

    existingUser.password = undefined;

    const token = jwt.sign(
      {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "8h",
      }
    );

    res.cookie("Authorization", "Bearer " + token, {
      expires: new Date(Date.now() + 8 * 60 * 60 * 1000),
      httpOnly: true,
      // sameSite: "None",
      // secure: true,
    });

    res.status(200).json({
      success: true,
      message: "User signed in successfully",
      user: existingUser,
    });
  } catch (error) {
    next(error);
  }
};

export const SignOut = async (req, res, next) => {
  try {
    res.clearCookie("Authorization");
    res.status(200).json({
      success: true,
      message: "User signed out successfully",
    });
  } catch (error) {
    next(error);
  }
};
