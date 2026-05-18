import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import { Button } from "../../Components";
import "./explore.page.css";

const ExplorePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <h1 style={{ color: "blue", textAlign: "center", marginTop: "10rem" }}>
        Explore Employee Management Features
      </h1>
      <div className="explore-container-2">
        <Button onClick={() => alert("View All Employees!")}>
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
    </>
  );
};

export default ExplorePage;
