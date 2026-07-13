import "./signinpage.css";
import { Formik } from "formik";
import joi from "joi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../Store/Slice/authSlice";   
import Loader from "../../Components/Loader/loader";

const SignInPage = ({ loadingState, loadingComponent: LoaderComponent }) => {
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isPasswordValid, setIsPasswordValid] = useState(true);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (email, password) => {
    const result = await dispatch(loginUser({ email, password }));

    if (loginUser.fulfilled.match(result)) {
      console.log("Login successful via Redux");
      navigate("/explore", { replace: true });
    } else {
      console.error("Login failed:", result.payload);
      alert(result.payload || "Login failed");
    }
  };

  return (
    <>
      {loadingState && LoaderComponent ? (
        <LoaderComponent />
      ) : (
        <div className="signin-page">
          <div className="header-container">
            <p className="header-title">Sign In</p>

            <div className="signin-main">
              <div className="signIn_container">
                {loading && (
                  <div className="login-loading">
                    <span className="spinner"></span>
                    <span>Logging in...</span>
                  </div>
                )}

                <Formik
                  initialValues={{ email: "", password: "" }}
                  onSubmit={(values, { setSubmitting }) => {
                    const { email, password } = values;

                    const emailOk = !joi.string().email().validate(email).error;
                    const passOk = !joi.string().min(6).validate(password).error;

                    setIsEmailValid(emailOk);
                    setIsPasswordValid(passOk);

                    if (emailOk && passOk) {
                      handleSubmit(email, password);
                    } else {
                      alert("Invalid email or password");
                    }

                    setSubmitting(false);
                  }}
                >
                  {({ values, handleChange, handleBlur, handleSubmit }) => (
                    <form onSubmit={handleSubmit} className="sign_form">
                      <input
                        type="email"
                        placeholder="Email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        name="email"
                        className="Input_field"
                        autoFocus
                      />
                      {!isEmailValid && <p className="error-message">Valid email required</p>}

                      <input
                        type="password"
                        placeholder="Password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        name="password"
                        className="Input_field"
                      />
                      {!isPasswordValid && <p className="error-message">Minimum 6 characters</p>}

                      <button type="submit" className="btn" disabled={loading}>
                        {loading ? "Signing In..." : "Sign In"}
                      </button>
                    </form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SignInPage;