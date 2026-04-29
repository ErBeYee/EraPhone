import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import axiosInstance from "../utils/AxiosInstance";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [produkCount, setProdukCount] = useState(0);
  const [todayStats, setTodayStats] = useState({
    order: 0,
    pemasukan: 0,
  });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const [produkRes, orderRes] = await Promise.all([
        axiosInstance.get("/eraphone/produk"),
        axiosInstance.get("/eraphone/order"),
      ]);

      const produk = produkRes.data?.data || [];
      const orders = orderRes.data?.data || [];

      setProdukCount(produk.length);

      // ===== ORDER HARI INI =====
      const today = new Date().toLocaleDateString("sv-SE");

      const todayOrders = orders.filter((item) => {
        const tgl = new Date(item.createdAt).toLocaleDateString("sv-SE");
        return tgl === today;
      });

      const pemasukanHariIni = todayOrders.reduce((total, item) => {
        return total + Number(item.total_harga || 0);
      }, 0);

      setTodayStats({
        order: todayOrders.length,
        pemasukan: pemasukanHariIni,
      });

      // ===== PENDAPATAN HARIAN DARI TABLE ORDER =====
      const grouped = {};

      orders.forEach((item) => {
        const tanggal = new Date(item.createdAt).toLocaleDateString("id-ID");

        if (!grouped[tanggal]) {
          grouped[tanggal] = 0;
        }

        grouped[tanggal] += Number(item.total_harga || 0);
      });

      const finalData = Object.keys(grouped).map((key) => ({
        tanggal: key,
        pendapatan: grouped[key],
      }));

      setChartData(finalData);
    } catch (error) {
      console.log(error);
    }
  };

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(angka);

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>

      <div className="stat-wrapper">
        <div className="card">
          <h3>{produkCount}</h3>
          <p>Total Produk</p>
        </div>

        <div className="card">
          <h3>{todayStats.order}</h3>
          <p>Order Hari Ini</p>
        </div>

        <div className="card">
          <h3>{formatRupiah(todayStats.pemasukan)}</h3>
          <p>Pendapatan Hari Ini</p>
        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <h4 style={{ marginBottom: 12 }}>Pendapatan Harian</h4>

        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="tanggal" />

            <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />

            <Tooltip formatter={(v) => formatRupiah(v)} />

            <Line
              type="monotone"
              dataKey="pendapatan"
              stroke="#2d89ef"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;