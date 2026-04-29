import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/AxiosInstance";
import "./Order.css";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrder();
  }, []);

  const getOrder = async () => {
    try {
      const res = await axiosInstance.get("/eraphone/order");
      setOrders(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const hapusOrder = async (id) => {
    if (!window.confirm("Hapus order ini?")) return;
    try {
      await axiosInstance.delete(`/eraphone/order/hapus/${id}`);
      getOrder();
    } catch (error) {
      alert(error.response?.data?.message || "Gagal hapus order");
    }
  };

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(angka);

  const formatTanggal = (iso) =>
    new Date(iso).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const badgeClass = (status) => {
    const map = {
      paid: "badge-paid",
      pending: "badge-pending",
      failed: "badge-failed",
      cancel: "badge-cancel",
    };
    return map[status] || "";
  };



  return (
    <div className="produk-container">
      <h3 className="produk-title">Daftar Order</h3>
      <table className="produk-table">
        <thead>
          <tr>
            <th>No</th>
            <th>User ID</th>
            <th>Jumlah Item</th>
            <th>Total Harga</th>
            <th>Status</th>
            <th>Tanggal</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>#{item.user_id}</td>
              <td>{item.items?.length || 0} item</td>
              <td>{formatRupiah(item.total_harga)}</td>
              <td>
                <span className={`badge ${badgeClass(item.status_pembayaran)}`}>
                  {item.status_pembayaran}
                </span>
              </td>
              <td>{formatTanggal(item.createdAt)}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => hapusOrder(item.id)}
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

export default Order;
