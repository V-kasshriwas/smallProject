export const Employee = {
  api: {
    Add: "http://localhost:3000/api/employees/addEmployee",
    get: "http://localhost:3000/api/employees/getAllEmployees",
    delete:(id)=> `http://localhost:3000/api/employees/deleteEmployee/${id}`
  }
}