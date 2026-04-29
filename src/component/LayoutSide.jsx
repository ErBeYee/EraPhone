import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import "./Lyout.css";

const LayoutSide = () => {
  return (
    <div className="main">
      <Sidebar />
      <div className="cntent">
          <NavBar />
        <div className="isi">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default LayoutSide;
