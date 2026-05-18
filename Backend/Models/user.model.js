import { DataTypes } from "sequelize";
import sequelize from "../Config/db.config.js";
import bcrypt from "bcrypt";  

const User = sequelize.define(
  "User",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value) {
        const salt = bcrypt.genSaltSync(10);
        const encryptedPassword = bcrypt.hashSync(value, salt);
        this.setDataValue("password", encryptedPassword);
      },
    },
    token: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    user_role: {
      type: DataTypes.ENUM("admin", "employee"),
      allowNull: false,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  },
);

export default User;
