import User from "../Models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

// Create a new user
export const createUser = async (req, res) => {
  try {
    const { user_name, email, password } = req.body;
    console.log("username", user_name);
    const token = jwt.sign(
      { user_id: user_name },
      process.env.JWT_SECRET || "jalsjflasdifaldjfasjdflasdfasljfasfjasfasdf",
      { expiresIn: process.env.TOKEN_EXPIRY || "1h" },
    );
    const newUser = await User.create({
      user_name: user_name,
      email,
      password,
      token,
      user_role: "employee",
    });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { user_id: user.user_id },
      process.env.JWT_SECRET || "jalsjflasdifaldjfasjdflasdfasljfasfjasfasdf",
      { expiresIn: process.env.TOKEN_EXPIRY || "1h" },
    );
    user.token = token;
    await user.save();
    res.status(200).json({
      token,
      message: "Sign-in successful",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = req.user;
    if (user) {
      await user.update({ user_name: username, email, password });
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = req.user;
    const role = user.user_role;
    if (role === "employee") {
      res.status(403).json({ message: "Admin users cannot be deleted" });
      return;
    }
    const deletedUser = await User.destroy({
      where: { user_id: user.user_id },
    });
    if (deletedUser) {
      res.status(200).json({ message: "User deleted successfully" });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
