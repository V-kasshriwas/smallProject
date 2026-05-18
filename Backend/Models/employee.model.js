import { DataTypes } from "sequelize";
import sequelize from "../Config/db.config.js";
import bcrypt from "bcrypt";
const Employee = sequelize.define("Employee", {
    employee_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    employee_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    department_id: {
        type: DataTypes.INTEGER,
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
        }
        
    },
    department_name: {
        type: DataTypes.ENUM("HR", "IT", "Sales", "BDE"),
        allowNull: false,
    },
    salary: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    date_of_joining: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM("Intern", "fulltime"),
        allowNull: false,
    },
}, {
    tableName: "employees",
    timestamps: false,
});

sequelize.sync()
    .then(() => {
        console.log("Employee table created successfully");
    }).catch((err) => {
        console.log("Error creating Employee table:", err);
    })


export default Employee;

    