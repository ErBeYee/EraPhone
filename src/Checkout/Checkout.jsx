import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./check.css";
import axiosInstance from "../utils/AxiosInstance";
import Indoregion from "../Indoregion/Indoregion";

const Checkout = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [produk, setProduk] = useState(null);
  const [qty, setQty] = useState(1);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [alamat, setAlamat] = useState({
    provinsi: "",
    kabupaten: "",
    kecamatan: "",
    kelurahan: "",
  });

  useEffect(() => {
    getProduk();
  }, []);

  const getProduk = async () => {
    try {
      const res = await axiosInstance.get(`/eraphone/produk/${id}`);
      setProduk(res.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const totalHarga = produk ? produk.harga * qty : 0;

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(angka);

  const handleNext = (e) => {
    e.preventDefault();
    if (qty > produk.stok) {
      alert(`Stok hanya ${produk.stok}`);
      return;
    }
    if (!alamat.kelurahan) {
      alert("Lengkapi alamat pengiriman dulu ya");
      return;
    }
    setStep(2);
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        alert("Silakan login dulu");
        navigate("/login");
        return;
      }

      // 1. Buat order
      const orderRes = await axiosInstance.post("/eraphone/order/tambah", {
        items: [{ produk_id: produk.id, qty }],
      });
      const orderId = orderRes.data.data.id;

      // 2. Minta snap token — endpoint: POST /eraphone/bayar/:order_id
      const snapRes = await axiosInstance.post(`/eraphone/bayar/${orderId}`);
      const { snap_token } = snapRes.data.data;

      // 3. Tampilkan popup Midtrans
      window.snap.pay(snap_token, {
        onSuccess: (result) => {
          console.log("Sukses:", result);
          alert("Pembayaran berhasil! Terima kasih.");
          navigate("/");
        },
        onPending: (result) => {
          console.log("Pending:", result);
          alert("Pembayaran pending, cek email kamu.");
          navigate("/");
        },
        onError: (result) => {
          console.log("Error:", result);
          alert("Pembayaran gagal, coba lagi.");
        },
        onClose: () => {
          alert("Popup ditutup, pembayaran belum selesai.");
        },
      });
    } catch (error) {
      console.log("produk:", produk);
      console.log("produk.id:", produk?.id);
      console.log("qty:", qty);
      alert(error.response?.data?.message || "Checkout gagal, coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout</h2>
      <p className="checkout-step">
        Step {step} dari 2: {step === 1 ? "Informasi & Alamat" : "Konfirmasi"}
      </p>

      <div className="product-box">
        <h3>{produk?.merk_hp}</h3>
        <p>Harga: {formatRupiah(produk?.harga)}</p>
        <p>Stok: {produk?.stok}</p>
        <p className="total">Total: {formatRupiah(totalHarga)}</p>
      </div>

      {step === 1 && (
        <form onSubmit={handleNext}>
          <h4>Jumlah</h4>
          <div className="qty-control">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              -
            </button>
            <input
              type="number"
              value={qty}
              min={1}
              max={produk?.stok}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(produk?.stok || 99, q + 1))}
            >
              +
            </button>
          </div>

          <h4 style={{ marginTop: "20px" }}>Alamat Pengiriman</h4>
          <Indoregion onChange={(val) => setAlamat(val)} />

          <br />
          <button
            className="btn-secondary"
            type="button"
            onClick={() => navigate(-1)}
          >
            Batal
          </button>
          <button className="btn-primary" type="submit">
            Lanjut
          </button>
        </form>
      )}

      {step === 2 && (
        <div>
          <h4>Konfirmasi Pembayaran</h4>
          <div className="confirm-info">
            <p>
              <strong>Produk:</strong> {produk?.merk_hp}
            </p>
            <p>
              <strong>Jumlah:</strong> {qty} unit
            </p>
            <p>
              <strong>Alamat:</strong>{" "}
              {[
                alamat.kelurahan,
                alamat.kecamatan,
                alamat.kabupaten,
                alamat.provinsi,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
          <p className="total">Total Bayar: {formatRupiah(totalHarga)}</p>
          <button
            className="btn-secondary"
            onClick={() => setStep(1)}
            disabled={loading}
          >
            Kembali
          </button>
          <button
            className="btn-primary"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? "Memproses..." : "Bayar Sekarang"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
