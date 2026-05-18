import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import { Button } from "../../Components";

const EmployeePage = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/explore");
  };

  return (
    <>
      <Header />
      <h1 style={{ color: "red", textAlign: "center", marginTop: "10rem" }}>
        Welcome to the Employee Page
      </h1>
      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}
      >
        <Button onClick={handleExploreClick}>let's explore more</Button>
      </div>
    </>
  );
};

export default EmployeePage;
