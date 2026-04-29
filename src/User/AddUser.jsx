import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adduser.css";
import axiosInstance from "../utils/AxiosInstance";

const AddUser = () => {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const roleList = ["admin", "customer"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!role) {
      alert("Role harus dipilih");
      return;
    }

    try {
      await axiosInstance.post("/eraphone/user/tambah", {
        nama,
        username,
        password,
        email,
        role,
      });

      alert("User berhasil ditambahkan");

      setNama("");
      setUsername("");
      setEmail("");
      setPassword("");
      setRole("");

      navigate(-1);
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Gagal tambah user");
    }
  };

  return (
    <div className="userr-container">
      <h3 className="user-title">Tambah User</h3>

      <form className="user-form" onSubmit={handleSubmit}>
        <label>Nama</label>
        <input
          className="user-input"
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
        />

        <label>Username</label>
        <input
          className="user-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          className="user-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          className="user-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Role</label>
        <select
          className="user-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="">Pilih Role</option>
          {roleList.map((r, i) => (
            <option key={i} value={r}>
              {r}
            </option>
          ))}
        </select>

        <div className="user-button-group">
          <button className="btn-submit" type="submit">
            Kirim
          </button>

          <button
            className="btn-back"
            type="button"
            onClick={() => navigate(-1)}
          >
            Kembali
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
