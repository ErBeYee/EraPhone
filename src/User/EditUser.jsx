import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./adduser.css";
import axiosInstance from "../utils/AxiosInstance";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const roleList = ["admin", "customer"];

  useEffect(() => {
    getUserById();
  }, []);

  const getUserById = async () => {
    try {
      const res = await axiosInstance.get(`/eraphone/user/${id}`);

      const data = res.data.data;

      setNama(data.nama);
      setUsername(data.username);
      setEmail(data.email);
      setPassword(data.password);
      setRole(data.role);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data user");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axiosInstance.patch(`/eraphone/user/ubah/${id}`, {
        nama,
        username,
        email,
        password,
        role,
      });

      alert("User berhasil diupdate");
      navigate("/eraphone/user");
    } catch (error) {
      console.log(error.response);
      alert("Gagal update user");
    }
  };

  return (
    <div className="userr-container">
      <h3 className="user-title">Edit User</h3>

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
        />

        <label>Role</label>
        <select
          className="user-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="">Pilih Role</option>
          {roleList.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="user-button-group">
          <button type="submit" className="btn-submit">
            Simpan
          </button>

          <button
            type="button"
            className="btn-back"
            onClick={() => navigate(-1)}
          >
            Kembali
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;