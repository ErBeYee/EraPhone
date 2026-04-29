import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from "./Login/Login";
import Register from "./Login/Register";
import LayoutSide from "./component/LayoutSide";
import Dashboard from "./Dashboard/Dashboar";
import Produk from "./Produk/Produk";
import AddProduk from "./Produk/AddProduk";
import EditProduk from "./Produk/EditProduk";
import Order from "./Order/Order";
import User from "./User/User";
import AddUser from "./User/AddUser";
import Landing from "./Landingpage/Landing";
import Checkout from "./Checkout/Checkout";
import OrderItem from "./OrderItem/OrderItem";
import EditUser from "./User/EditUser";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Landing />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/eraphone" element={<LayoutSide />}>
            <Route path="dashboard" element={<Dashboard />} />

            <Route path="produk" element={<Produk />} />
            <Route path="produk/add" element={<AddProduk />} />
            <Route path="produk/edit/:id" element={<EditProduk />} />

            <Route path="order" element={<Order />} />
            <Route path="orderItem" element={<OrderItem />} />
            <Route path="user" element={<User />} />
            <Route path="user/edit/:id" element={<EditUser />} />
            <Route path="user/add" element={<AddUser />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
