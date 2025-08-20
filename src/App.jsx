import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import DashBoard from "./Pages/DashBoard";
import Transaction from "./Pages/Transaction";
import AddTransaction from "./Pages/AddTransaction";
import NotFoud from "./Pages/NotFoud";
import NavBar from "./Componets/NavBar";
import Report from "./Pages/Report";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <NavBar></NavBar>

        <Routes>
          <Route path="/" element={<DashBoard />}></Route>
          <Route path="/transaction" element={<Transaction />}></Route>
          <Route path="/reports" element={<Report />}></Route>
          <Route path="/add-transaction" element={<AddTransaction />}></Route>
          <Route path="*" element={<NotFoud />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
