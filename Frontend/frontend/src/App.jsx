import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import EmployeePage from "./Pages/EmployeePage/employees.page.jsx";
import ExplorePage from "./Pages/ExplorePage/explore.page.jsx";
import AddEmployeePage from "./Pages/AddEmployeepage/AddEmployee.jsx";
import SignInPage from "./Pages/SignInPage/SignInPage.jsx";
import ViewPage from "./Pages/ViewPage/ViewPage.jsx";
import Loader from "./Components/Loader/loader.jsx";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute.jsx";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/signIn"
        element={
          <SignInPage loadingState={loading} loadingComponent={Loader} />
        }
      />

      {/* Protected routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <EmployeePage loadingState={loading} Loader={Loader} />
          </PrivateRoute>
        }
      />
      <Route
        path="/explore"
        element={
          <PrivateRoute>
            <ExplorePage loadingState={loading} />
          </PrivateRoute>
        }
      />
      <Route
        path="/addemployee"
        element={
          <PrivateRoute>
            <AddEmployeePage loadingState={loading} Loader={Loader} />
          </PrivateRoute>
        }
      />
      <Route
        path="/ViewPage"
        element={
          <PrivateRoute>
            <ViewPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;