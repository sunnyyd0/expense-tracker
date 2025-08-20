import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/NavBar.css";

const NavBar = () => {
  const [quote, setQuote] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const fetchquote = async () => {
    const response = await fetch("https://quotes-api-self.vercel.app/quote");
    const data = await response.json();
    setQuote(data.quote);
    setIsModalOpen(true);
  };
  const handleReset = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h1 className="logo">Expense Tracker</h1>
      <ul className="nav-links">
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to={"/"}>📊 Dashboard</Link>
        </li>
        <li className={location.pathname === "/transaction" ? "active" : ""}>
          <Link to={"/transaction"}>📄 Transaction</Link>
        </li>
        <li className={location.pathname === "/reports" ? "active" : ""}>
          <Link to={"/reports"}>⏳ Reports</Link>
        </li>
        <li>
          <div onClick={() => fetchquote()} className="quote-btn">
            💡 Get Quote
          </div>
        </li>
        <li>
          <div onClick={handleReset} className="reset-btn">
            🔄 Reset
          </div>
        </li>
      </ul>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>{quote}</p>
            <button className="cls-btn" onClick={() => setIsModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
