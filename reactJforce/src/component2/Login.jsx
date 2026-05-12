import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  

    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        formData
      );

      const role = res.data;

      if (role === "ROLE_USER") {
        navigate("/home");
      }

    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <div className="containers">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br />

        <button type="submit">Login</button>

        <p>
          don't have an account? <Link to="/">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

 


 