import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import Header from "../../Components/Header";
import { Button } from "../../Components";

const EmployeePage = ({ loadingState, Loader }) => {
  const navigate = useNavigate();

  const handleExploreClick = useCallback(() => {
    navigate("/explore");
  }, []);

  return (
    <>{(loadingState) ? (<><Loader /></>) : (<>
      < Header />
      <h1 style={{ color: "red", textAlign: "center", marginTop: "10rem" }}>
        Welcome to the Employee Page
      </h1>
      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}
      >
        <Button onClick={handleExploreClick}>let's explore more</Button>
      </div>
    </>
    )
    }
    </>
  );
};

export default EmployeePage;
