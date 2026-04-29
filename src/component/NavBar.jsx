import React from "react";
import { useNavigate } from "react-router-dom";
import "./Nav.css";

const NavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="nav">
      <ul className="nav-list">
        <li>
          <button onClick={handleLogout} className="nav-item">
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default NavBar;
