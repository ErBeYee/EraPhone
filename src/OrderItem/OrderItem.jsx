import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/AxiosInstance";

const OrderItem = () => {
  const [Order, setOrder] = useState([]);

  useEffect(() => {
    getOrder();
  }, []);
  const getOrder = async () => {
    try {
      const res = await axiosInstance.get(`/eraphone/orderItem`);
      // console.log(res.data);

      setOrder(res.data.data);
    } catch (error) {
      console.log(error);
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
      <h3 className="produk-title">Daftar Order Item</h3>
      <table className="produk-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Order ID</th>
            <th>Produk</th>
            <th>Total Harga</th>
            <th>Qty</th>
          </tr>
        </thead>
        <tbody>
          {Order.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.order_id}</td>
              <td>{item.produk_id}</td>
              <td>{formatRupiah(item.price)}</td>
              <td>{item.qty}</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderItem;
