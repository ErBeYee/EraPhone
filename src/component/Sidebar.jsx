import React from "react";
import { NavLink } from "react-router-dom";
import "./Side.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Admin</h2>

      <nav className="sidebar-menu">
        <NavLink to="/eraphone/dashboard" className="menu-item">
          Dashboard
        </NavLink>
        <NavLink to="/eraphone/produk" className="menu-item">
          Produk
        </NavLink>
        <NavLink to="/eraphone/user" className="menu-item">
          User
        </NavLink>
        <NavLink to="/eraphone/order" className="menu-item">
          Order
        </NavLink>{" "}
        <NavLink to="/eraphone/orderItem" className="menu-item">
          Order Item
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
