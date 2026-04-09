import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./register.css";

export default function Login() {
  const navigate = useNavigate();

  const generateError = (err) =>
    toast.error(err, {
      position: "bottom-right",
    });

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/login",
        { ...values },
        { withCredentials: true }
      );

      if (data) {
        if (data.errors) {
          const { name, email, password } = data.errors;
          if (name) generateError(name);
          else if (email) generateError(email);
          else if (password) generateError(password);
        } else {
          const pattern1 = new RegExp("^DIVISION\\d+$");
          const pattern2 = new RegExp("^D\\d+ADST\\d+$");
          localStorage.setItem("rolename", values.name);
          if (pattern1.test(values.name)) {
            navigate("/");
          } else if (pattern2.test(values.name)) {
            navigate("/");
          } else {
            if (values.name === "DGST") navigate("/");
            else navigate("/");
          }
        }
      }
    } catch (err) {
      console.log("Error in axios post! from login.jsx");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">
          Login Account
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Name
            </label>
            <input
              className="form-control rounded-3"
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={(e) =>
                setValues({ ...values, [e.target.name]: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              className="form-control rounded-3"
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={(e) =>
                setValues({ ...values, [e.target.name]: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              className="form-control rounded-3"
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={(e) =>
                setValues({ ...values, [e.target.name]: e.target.value })
              }
            />
          </div>

          <button
            className="btn btn-primary w-100 rounded-3 fw-semibold"
            type="submit"
          >
            Login
          </button>
        </form>

       
      </div>
      <ToastContainer />
    </div>
  );
}
