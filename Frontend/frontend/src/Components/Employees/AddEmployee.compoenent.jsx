import react from "react";
import { useState, useEffect, useCallback } from "react";
import useFetch from "../Hooks/uesFetch";
import Loader from "../Loader/loader";
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { addEmployee } from "../../Store/Slice/UserSlice";
import { useDispatch } from "react-redux";
import { Notify } from "../Notify/Notify";

const AddEmployee = () => {
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        password: "",
        department_id: "",
        department_name: "",
        salary: "",
        Date_of_joining: ""
    });
    const [data, setData] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const handleChange = useCallback((e) => {
        const { name, value } = e.target;

        setEmployee((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    }, []);

    const handleReset = useCallback(() => {
        setEmployee({
            name: "",
            email: "",
            password: "",
            department_id: "",
            department_name: "",
            salary: "",
            Date_of_joining: ""
        })
    }, [])



    // const handleSubmit = useCallback(async () => {
    //     console.log("clicked handle submit --->", employee)
    //     try {
    //         const result = await axios.post("http://localhost:3000/api/employees/addEmployee", {
    //             payload: employee
    //         }

    //         )
    //         if (result) {
    //             const res = JSON.stringify(result);
    //             swal(Notify.success)
    //             handleReset();
    //         } else {
    //             swal(Notify.failure)

    //         }

    //     } catch (err) {
    //         throw err;
    //     }
    // }, [employee]);

    const handleSubmit = useCallback(async () => {
        try {
            console.log("clicked handle submit --->", employee)
            dispatch(addEmployee(employee))
        } catch (err) {
            
            console.log(err, "err-->")
            swal(Notify.ApiFailed);
        }
        
    }, [employee]);
    const handleView = useCallback(() => {
        navigate("/ViewPage");
    }, [])



    return (
        <div>
            <h2>Add Employee</h2>
            <form className="form-label">
                <div className="row g-3 align-item-center">
                    <div class="col-auto">
                        <label class="col-form-label">Name:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="text"
                            name="name"
                            value={employee.name}
                            onChange={handleChange}
                            class="form-control"
                            placeholder="Name"
                        />
                    </div>

                    <div class="col-auto">
                        <label class="col-form-label"> Email:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="email"
                            name="email"
                            value={employee.email}
                            onChange={handleChange}
                            class="form-control"
                            placeholder="name@example.com"
                        />
                    </div>

                    <div class="col-auto">
                        <label class="col-form-label">Department id:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="number"
                            name="department_id"
                            value={employee.department_id}
                            onChange={handleChange}
                            class="form-control"
                        />
                    </div>


                    {/**department name */}

                    <div class="col-auto">
                        <label class="col-form-label">Department Name:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="text"
                            name="department_name"
                            value={employee.department_name}
                            onChange={handleChange}
                            class="form-control"
                            placeholder="(IT,Sales,HR,BDE)"
                        />
                    </div>
                    {/**department name */}

                    <div class="col-auto">
                        <label class="col-form-label">Password:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="password"
                            name="password"
                            value={employee.password}
                            onChange={handleChange}
                            class="form-control"
                            placeholder="must be include capital, small, numerics and special character"
                        />
                    </div>

                    {/**department name */}

                    <div class="col-auto">
                        <label class="col-form-label">Salary:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="number"
                            name="salary"
                            value={employee.salary}
                            onChange={handleChange}
                            class="form-control"
                            placeholder="monthly in hand"
                        />
                    </div>

                    {/**department name */}

                    <div class="col-auto">
                        <label class="col-form-label">Date of Joining:</label>
                    </div>
                    <div class="col-auto">
                        <input
                            type="date"
                            name="Date_of_joining"
                            value={employee.Date_of_joining}
                            onChange={handleChange}
                            class="form-control"
                        />
                    </div>
                </div>

                <button type="button" class="btn  btn-primary" onClick={handleSubmit}>Add Employee</button>
                <button type="button" class="btn btn-danger" onClick={handleView}>View Employee</button>
            </form>
        </div>
    );
};
export default AddEmployee;
