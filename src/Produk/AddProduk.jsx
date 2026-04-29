import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./addproduk.css";
import axiosInstance from "../utils/AxiosInstance";

const AddProduk = () => {
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");
  const [gambar, setGambar] = useState(null);
  const [brand, setBrand] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [preview, setPreview] = useState(null);

  const brandList = ["Samsung", "Xiaomi", "Oppo", "Vivo", "Apple"];

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setGambar(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("merk_hp", namaProduk);
    formData.append("brand", brand);
    formData.append("harga", harga);
    formData.append("stok", stok);
    formData.append("gambar", gambar);
    try {
      await axiosInstance.post(
        `/eraphone/produk/tambah`,

        formData,
      );
      alert("Produk berhasil ditambahkan");
      console.log(gambar);
      navigate(-1);
    } catch (error) {
      console.log(error.response);
      alert("Gagal tambah produk");
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">Tambah Produk</h3>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-group">
          <label>Nama Produk</label>
          <input
            className="form-input"
            type="text"
            value={namaProduk}
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Gambar</label>
          <input
            className="form-input"
            type="file"
            accept="image/*"
            onChange={handleChangeImage}
            required
          />
          {preview && (
            <img
              src={preview}
              alt="preview"
              width={150}
              style={{ marginTop: "10px", borderRadius: "6px" }}
            />
          )}
        </div>

        <div className="form-group">
          <label>Brand</label>
          <select
            className="form-input"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            required
          >
            <option value="">Pilih Brand</option>
            {brandList.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Harga</label>
          <input
            className="form-input"
            type="number"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Stok</label>
          <input
            className="form-input"
            type="number"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Kirim
          </button>

          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate(-1)}
          >
            Kembali
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduk;
