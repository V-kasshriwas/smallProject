import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import { Button } from "../../Components";
import Loader from "../../Components/Loader/loader";
import "./explore.page.css";

const ExplorePage = ({ loadingState }) => {
  const navigate = useNavigate();

  return (
    <>
      {loadingState ? (
        <Loader />
      ) : (
        <div>
          <Header />

          <h1
            style={{
              color: "blue",
              textAlign: "center",
              marginTop: "10rem",
            }}
          >
            Explore Employee Management Features
          </h1>

          <div className="explore-container-2">
            <Button onClick={() => navigate("/viewpage")}>
              View All Employees
            </Button>

            <Button onClick={() => navigate("/addemployee")}>
              Add New Employee
            </Button>

            <Button onClick={() => alert("Search Employees!")}>
              Search Employees
            </Button>

            <Button onClick={() => navigate("/")}>Back to Home</Button>
          </div>
        </div>
      )}
    </>
  );
};

export default ExplorePage;
