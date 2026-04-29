import React, { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/AxiosInstance";

const Register = () => {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosInstance.post(
        "/eraphone/user/tambah",
        {
          nama,
          username,
          password,
          email,
        },
      );

      alert("Register berhasil");
      navigate("/login");
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message);
    }
  };

  const Login = () => {
    navigate("/login");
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
          <h3 className="login-title">Register</h3>

          <div className="login-group">
            <label>Nama</label>
            <input
              type="text"
              placeholder="Masukkan Nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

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

          <div className="login-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Masukkan Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Register
          </button>
          <h5>
            Sudah Punya Akun?
            <span onClick={Login} style={{ cursor: "pointer"}}>
              Login
            </span>
          </h5>
        </form>
      </div>
    </div>
  );
};

export default Register;
