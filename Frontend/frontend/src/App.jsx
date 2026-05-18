import { useState, useCallback, useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import EmployeePage from "./Pages/EmployeePage/employees.page.jsx";
import ExplorePage from "./Pages/ExplorePage/explore.page.jsx";
import AddEmployeePage from "./Pages/AddEmployeepage/AddEmployee.jsx";
import SignInPage from "./Pages/SignInPage/SignInPage.jsx";
import Loader from "./Components/Loader/loader.jsx";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      navigate("/signIn");
    }
  }, [loading, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route path="/" element={<EmployeePage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/addemployee" element={<AddEmployeePage />} />
      <Route path="/signIn" element={<SignInPage />} />
    </Routes>
  );
}

export default App;
