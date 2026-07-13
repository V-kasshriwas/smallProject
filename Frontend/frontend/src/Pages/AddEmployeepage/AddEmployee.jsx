import React from "react";
import Header from "../../Components/Header";
import AddEmployee from "../../Components/Employees/AddEmployee.compoenent";

const AddEmployeePage = ({ loadingState, Loader }) => {
  return (
    <>
      {loadingState ? (
        <Loader />
      ) : (
        <div>
          <Header />
          <div>
            <AddEmployee />
          </div>
        </div>
      )}
    </>
  );
};

export default AddEmployeePage;
