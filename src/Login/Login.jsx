import React, { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://kurnia.petik.or.id/eraphone/login",
        {
          username,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login berhasil");

      if (user.role === "admin") {
        navigate("/eraphone/dashboard");
      } else if (user.role === "customer") {
        navigate("/");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log(error.response);
      alert(error.response?.data?.message || "Username / Password salah");
    }
  };

  const Register = () => {
    navigate("/register");
  };
  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-overlay">
          <h1>EraPhone</h1>
          <p>Temukan smartphone terbaik dengan harga terjangkau</p>
        </div>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h3 className="login-title">Login</h3>

          <div className="login-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="login-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
          <h5>
            Belum Punya Akun?
            <span
              onClick={Register}
              style={{ cursor: "pointer"}}
            >
              Daftar
            </span>
          </h5>
        </form>
      </div>
    </div>
  );
};

export default Login;
