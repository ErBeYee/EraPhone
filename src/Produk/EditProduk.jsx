import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./addproduk.css";
import axiosInstance from "../utils/AxiosInstance";

const EditProduk = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");
  const [brand, setBrand] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState("");

  const brandList = ["Samsung", "Xiaomi", "Oppo", "Vivo", "Apple"];

  useEffect(() => {
    getProdukById();
  }, []);

  const getProdukById = async () => {
    try {
      const res = await axiosInstance.get(`/eraphone/produk/${id}`);

      const data = res.data.data;

      setNamaProduk(data.merk_hp);
      setBrand(data.brand);
      setHarga(data.harga);
      setStok(data.stok);

      setPreview(`https://kurnia.petik.or.id/uploads/${data.gambar}`);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setGambar(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("merk_hp", namaProduk);
      formData.append("brand", brand);
      formData.append("harga", harga);
      formData.append("stok", stok);

      // kirim gambar hanya kalau diganti
      if (gambar) {
        formData.append("gambar", gambar);
      }

      await axiosInstance.patch(`/eraphone/produk/ubah/${id}`, formData);

      alert("Produk berhasil diupdate");
      navigate("/eraphone/produk");
    } catch (error) {
      console.log(error.response);
      alert("Gagal update produk");
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">Edit Produk</h3>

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
            Simpan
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

export default EditProduk;
