import { useState, useEffect } from "react"
import { fetchUser } from "../../Store/Slice/UserSlice.js"
import useFetch from "../../Components/Hooks/uesFetch.js"
import ListingComponent from "../../Components/ListingComponent/ListingComponent.jsx"
import { Employee } from "../../ApiEndpoints/user.endpoint.jsx"
import Loader from "../../Components/Loader/loader.jsx"
import Header from "../../Components/Header.jsx"
import { useDispatch, useSelector } from "react-redux"
import "./viewpage.css"


const ViewPage = () => {
    const [resData, setResData] = useState(null);
    const [dataResponse, setDataResponse] = useState(false);

    //custom hook api calling
    // const { data, error, loading } = useFetch(Employee.api.get, {
    // })
    const dispatch = useDispatch();


 //redux api calling 
    const { data, error, loading } = useSelector((state) => state.employee)

    useEffect(() => {
        dispatch(fetchUser());
    }, [dispatch])




    //logger
    useEffect(() => {
        if (data) {
            setDataResponse(true);
            console.log(data, "data")


        } else {
            setDataResponse(false);
        }
    }, [data, error, loading])


    return (
        <>
            {(loading) ? (<><Loader /></>) : (<>
                <div className="Table_main_container">

                    <Header />
                    <div className="listingContainer">
                        {(dataResponse) ? (
                            <>
                                < ListingComponent heading={Object.keys(data[0]).filter((key) => key != "password" && key != "department_id" && key != "role")} data={data}  /></>) : (
                            <>
                                <div className="nullHeading"> <h1>No data Available</h1></div>
                            </>
                        )
                        }
                    </div>
                </div>
            </>)

            }


        </>
    )
}

export default ViewPage;