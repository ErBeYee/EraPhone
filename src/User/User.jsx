import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./User.css";
import axiosInstance from "../utils/AxiosInstance";

const User = () => {
  const [user, setUser] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const res = await axiosInstance.get("/eraphone/user");
      setUser(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handDelete = async (id) => {
    const confirm = window.confirm("Anda yakin ingin hapus user ini?");
    if (!confirm) return;
    try {
      await axiosInstance.delete(`/eraphone/user/hapus/${id}`);
      getUser();
    } catch (error) {
      alert(error.response?.data?.message || "Gagal menghapus user");
    }
  };

  return (
    <div className="user-container">
      <h3 className="user-titlee">Daftar User</h3>
      <button className="btn-tambah" onClick={() => navigate("add")}>
        + Tambah User
      </button>
      <table className="user-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {user.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.nama}</td>
              <td>{item.username}</td>
              <td>{item.email}</td>
              <td>
                <span className={`role-badge ${item.role}`}>{item.role}</span>
              </td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => navigate(`/eraphone/user/edit/${item.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handDelete(item.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default User;
