import { useCallback } from "react"
import { deleteEmployee } from "../../Store/Slice/UserSlice"
import { useDispatch, useSelector } from "react-redux"
import "./listingcomponent.css"
import axios from "axios"
import { Notify } from "../Notify/Notify"
const ListingComponent = ({ heading, data }) => {

    const dispatch = useDispatch();
    // const {data,error,loading} = useSelector((state)=>employee.state)

    const handleDelete = useCallback(async (id) => {
        try {
            console.log("function runnig well", id)
            dispatch(deleteEmployee(id));
            // const result = await axios.delete(`http://localhost:3000/api/employees/deleteEmployee/${id}`)
            // if (result) {
            //     swal(Notify.success)
            // }
        } catch (err) {
            console.log(err, "err--->")
            swal(Notify.ApiFailed)

        }

    }, [])
    return (<>
        <div className="table_container">

            <table className="table_body">
                <thead className="table_headings">
                    <tr >
                        {heading.map((head) => (
                            <th key={head}>{head}</th>
                        ))}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={row.id || rowIndex} className="table_row">

                            {heading.map((value) => (

                                <td key={value} className="table_data">{row[value]}</td>
                            ))}

                            <td className="table_data"><button className="btn btn-primary" >update</button><button className="btn btn-danger" onClick={() => handleDelete(data[rowIndex].employee_id)}>Delete</button></td>

                        </tr>

                    ))}

                </tbody>
            </table>
        </div>
    </>
    )
}
export default ListingComponent;



// const ListingComponent = ({ heading, data }) => {
//     const heads = heading.map((val) => {
//         return val
//     })
//     return (
//         <>
//             <table>
//                 <thead>
//                     <tr>
//                         <th key={heads}>{heads}</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         data.map((row, rowIndex) => {
//                             <tr key={row.id || rowIndex}>{
//                                 heading.map((value) => (
//                                     <td key={value}>row[value]</td>
//                                 ))
//                             }

//                             </tr>
//                         })
//                     }
//                 </tbody>




//             </table>

//         </>
//     )
// }
