import { employeeController } from "../Controller/index.js";
import express from "express";

const employeeRouter = express.Router();
employeeRouter.post("/addEmployee", employeeController.createEmployee);
employeeRouter.get("/getAllEmployees", employeeController.getAllEmployees);
employeeRouter.get("/getEmployeeById/:id", employeeController.getEmployeeById);
employeeRouter.put("/updateEmployee/:id", employeeController.updateEmployee);
employeeRouter.delete("/deleteEmployee/:id", employeeController.deleteEmployee);

export default employeeRouter;