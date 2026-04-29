import "./Produk.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/AxiosInstance";

const Produk = () => {
  const [produk, setProduk] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProduk();
  }, []);
  const getProduk = async () => {
    try {
      const res = await axiosInstance.get(`/eraphone/produk`);
      // console.log(res.data.data);

      setProduk(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handDelet = async (id) => {
    const msg = window.confirm("Anda yakin ingin hapus produk ini?");

    if (!msg) return;
    try {
      const res = await axiosInstance.delete(
        `/eraphone/produk/hapus/${id}`,
      );
      getProduk();
    } catch (error) {
      console.log(error.response);
    }
  };
  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(angka);
  };
  return (
    <div className="produk-container">
      <h3 className="produk-title">Daftar Produk</h3>
      <button className="btn-tambah" onClick={() => navigate("add")}>
        Tambah Produk
      </button>
      <table className="produk-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Image</th>
            <th>Brand</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {produk.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.merk_hp}</td>
              <td>
                <img
                  className="produk-img"
                  src={`https://kurnia.petik.or.id/uploads/${item.gambar}`}
                  width={150}
                />
              </td>
              <td>{item.brand}</td>
              <td>{formatRupiah(item.harga)}</td>
              <td>{item.stok}</td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => navigate(`/eraphone/produk/edit/${item.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handDelet(item.id)}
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

export default Produk;
