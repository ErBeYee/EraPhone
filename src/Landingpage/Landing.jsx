import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";
import axiosInstance from "../utils/AxiosInstance";
import cta from "../assets/cta.png";

const Landing = () => {
  const navigate = useNavigate();

  const [produk, setProduk] = useState([]);
  const [filterProduk, setFilterProduk] = useState([]);
  const [isLogin, setIsLogin] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [brands, setBrands] = useState([
    { brand: "Samsung" },
    { brand: "Xiaomi" },
    { brand: "Oppo" },
    { brand: "Vivo" },
    { brand: "Apple" },
  ]);

  useEffect(() => {
    getProduk();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (token && user) {
      if (user.role === "admin") {
        navigate("/eraphone/dashboard");
      } else {
        setIsLogin(true);
      }
    }
  }, []);

  useEffect(() => {
    let result = produk;

    if (search) {
      result = result.filter(
        (item) =>
          item.merk_hp.toLowerCase().includes(search.toLowerCase()) ||
          item.brand.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (selectedBrand) {
      result = result.filter((item) => item.brand === selectedBrand);
    }

    setFilterProduk(result);
  }, [search, selectedBrand, produk]);

  const getProduk = async () => {
    try {
      const res = await axiosInstance.get("/eraphone/produk");

      setProduk(res.data.data);
      setFilterProduk(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filterByBrand = (brand) => {
    setSelectedBrand(brand);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLogin(false);
    alert("Berhasil logout");
  };

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(angka);
  };

  const handleSearch = async () => {
    try {
      if (!search) {
        setFilterProduk(produk);
        return;
      }

      const res = await axiosInstance.get(
        `/eraphone/search/produk?q=${search}`,
      );

      setFilterProduk(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="landing-container">
      <div className="navbar">
        <h2>EraPhone Store</h2>

        {isLogin ? (
          <button className="btn-login" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button className="btn-login" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>

      <div className="hero-banner">
        <div className="hero-overlay">
          <img src={cta} alt="banner" className="hero-img" />
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Cari HP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button className="brand-btn" onClick={() => setSelectedBrand(null)}>
        All
      </button>

      {brands.map((item, index) => (
        <button
          key={index}
          className="brand-btn"
          onClick={() => filterByBrand(item.brand)}
        >
          {item.brand}
        </button>
      ))}

      <div className="product-grid">
        {filterProduk.length === 0 ? (
          <p style={{ textAlign: "center", width: "100%" }}>
            Produk tidak ditemukan
          </p>
        ) : (
          filterProduk.map((item) => (
            <div className="cardd" key={item.id}>
              <img
                src={`https://kurnia.petik.or.id/uploads/${item.gambar}`}
                alt={item.merk_hp}
              />
              <div className="isis">
                <small>{item.brand}</small>
                <h4>{item.merk_hp}</h4>
                <small>Stok:{item.stok}</small>
                <p className="price">{formatRupiah(item.harga)}</p>
              </div>
              <div className="bnt">
                <button
                  className="btn-detail"
                  onClick={() => {
                    const token = localStorage.getItem("token");

                    if (!token) {
                      alert("Silakan login terlebih dahulu");
                      navigate("/");
                    } else {
                      navigate(`/checkout/${item.id}`);
                    }
                  }}
                >
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3>EraPhone Store</h3>
            <p>
              Toko online smartphone terpercaya dengan harga terbaik dan
              kualitas original.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} EraPhone Store. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
