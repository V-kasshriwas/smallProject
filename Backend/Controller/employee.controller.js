import Employee from "../Models/employee.model.js";

// Create a new employee
export const createEmployee = async (req, res) => {
  try {
    const {
      employee_name,
      department_id,
      email,
      password,
      department_name,
      salary,
      date_of_joining,
      role,
    } = req.body;
    const newEmployee = await Employee.create({
      employee_name,
      department_id,
      email,
      password,
      department_name,
      salary,
      date_of_joining,
      role,
    });
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//get all employees
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll();
    if (employees) {
      res.status(200).json(employees);
    } else {
      res.status(404).json({ message: "No employees found" });
    }
  } catch (error) {
    console.log("whats the issue ");
    res.status(500).json({ message: "ek bhi nhi mila ", hello: "world" });
  }
};

//delete an employee
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEmployee = await Employee.destroy({
      where: { employee_id: id },
    });
    if (deletedEmployee) {
      res.status(200).json({ message: "Employee deleted successfully" });
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update an employee
export const updateEmployee = async (req, res) => {
  try {
    const { id, department_id } = req.params;

    const {
      employee_name,
      email,
      password,
      department_name,
      salary,
      date_of_joining,
      role,
    } = req.body;
    const employee = await Employee.findByPk(id);
    if (employee) {
      employee.employee_name = employee_name || employee.employee_name;
      employee.email = email || employee.email;
      employee.password = password || employee.password;
      employee.department_name = department_name || employee.department_name;
      employee.salary = salary || employee.salary;
      employee.date_of_joining = date_of_joining || employee.date_of_joining;
      employee.role = role || employee.role;

      await employee.save();
      res.status(200).json(employee);
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);
    if (employee) {
      res.status(200).json(employee);
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeeByDepartment = async (req, res) => {
  try {
    const { department_name } = req.params;
    const employee = await Employee.findAndCountAll({
      where: { department_name },
    });
    if (employee) {
      res.status(200).json(employee);
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
