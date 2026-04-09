import React, { useContext, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import ConnectionContext from "../Connection/Connection.js";
import "react-toastify/dist/ReactToastify.css";
import "./register.css";

export default function Register() {
  const { account, contract } = useContext(ConnectionContext);

  const generateError = (err) =>
    toast.error(err, {
      position: "bottom-right",
      theme: "colored",
      autoClose: 2500,
    });

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const pattern1 = new RegExp("^DIVISION\\d+$");
    const pattern2 = new RegExp("^D\\d+ADST\\d+$");

    if (pattern1.test(values.name)) {
      try {
        const { data } = await axios.post(
          "http://localhost:4000/register",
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
            await contract.methods.divisionsadd(values.name).send({ from: account });
            toast.success("Division added successfully!", { position: "top-center" });
            setTimeout(() => window.location.reload(), 1500);
          }
        }
      } catch (err) {
        console.log("Error in axios post! from register.jsx");
      }
    } else if (pattern2.test(values.name)) {
      try {
        const { data } = await axios.post(
          "http://localhost:4000/register",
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
            let temp = 0;
            for (let i = 1; i < values.name.length; i++) {
              if (parseInt(values.name[i], 10)) {
                temp = temp * 10 + parseInt(values.name[i], 10);
              } else break;
            }
            let div = "DIVISION" + String(temp);
            let adst = values.name;
            await contract.methods.adstsadd(div, adst).send({ from: account });
            toast.success("Unit added successfully!", { position: "top-center" });
            setTimeout(() => window.location.reload(), 1500);
          }
        }
      } catch (err) {
        console.log("Error in axios post! from register.jsx");
      }
    } else {
      generateError("The name should be in given format!");
      return;
    }
  };

  return (
    <>
      <div className="register-wrapper">
        <div className="register-card shadow-lg">
          <h2 className="register-title">🚀 Register Account</h2>
          <p className="register-subtitle">
            Please fill in the details to create an account
          </p>

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Enter unique ID (e.g. DIVISION1 / D1ADST1)"
                onChange={(e) =>
                  setValues({ ...values, [e.target.name]: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={(e) =>
                  setValues({ ...values, [e.target.name]: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                className="form-input"
                type="password"
                name="password"
                placeholder="Enter a strong password"
                onChange={(e) =>
                  setValues({ ...values, [e.target.name]: e.target.value })
                }
              />
            </div>

            <button className="form-btn" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
