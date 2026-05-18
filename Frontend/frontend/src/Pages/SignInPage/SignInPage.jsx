import "./signinpage.css";
import { Formik } from "formik";
import joi from "joi";
import { useState } from "react";

const SignInPage = () => {
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isPasswordValid, setIsPasswordValid] = useState(true);
  const handleSubmit = async (email, password) => {
    try {
      const response = await fetch("http://localhost:5000/api/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        const token = data.token; // Assuming the token is returned in the response
        token
          ? localStorage.setItem("authToken", token)
          : console.warn("No token received from server.");
        console.log("Sign-in successful:", data);
        // Handle successful sign-in (e.g., redirect, store token, etc.)
      } else {
        const errorData = await response.json();
        console.error("Sign-in failed:", errorData);
        alert("Sign-in failed: " + errorData.message);
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
      alert("An error occurred during sign-in. Please try again later.");
    }
  };

  return (
    <div className="signin-page">
      <div className="header-container">
        <p className="header-title">Sign In</p>
        <div className="signin-main">
          <div className="signIn_container">
            <Formik
              initialValues={{ email: "", password: "" }}
              onSubmit={(values) => {
                // Handle form submission
                console.log("Form submitted with values:", values);
                const { email, password } = values;
                const emailValidation = joi.string().email().validate(email);
                const passwordValidation = joi
                  .string()
                  .min(6)
                  .validate(password);

                setIsEmailValid(emailValidation.error === undefined);
                setIsPasswordValid(passwordValidation.error === undefined);

                if (
                  emailValidation.error === undefined &&
                  passwordValidation.error === undefined
                ) {
                  setIsEmailValid(true);
                  setIsPasswordValid(true);
                  handleSubmit(email, password);
                } else {
                  alert("Invalid email or password!");
                }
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
                    autoFocus={true}
                  />
                  {!isEmailValid && (
                    <p className="error-message">
                      Please enter a valid email address.
                    </p>
                  )}
                  <input
                    type="password"
                    placeholder="Password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="password"
                    className="Input_field"
                  />
                  {!isPasswordValid && (
                    <p className="error-message">
                      Password must be at least 6 characters long.
                    </p>
                  )}
                  <button type="submit" className="btn">
                    Sign In
                  </button>
                </form>
              )}
            </Formik>
          </div>

          <div className="signin-divider" />

          <div className="signin-right">
            <h2>Innovate your team journey</h2>
            <p className="signin-right-text">
              Build better employee experiences with faster onboarding, smarter
              workflows, and a cleaner dashboard.
            </p>
            <p className="signin-right-note">
              Sign in to unlock insights, automation, and a more empowering work
              environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SignInPage;
