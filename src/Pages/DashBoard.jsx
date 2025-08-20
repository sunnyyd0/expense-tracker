import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import TransactoinCards from "../Componets/TransactoinCards";
import "../styles/Dashboard.css";
import RecentTransactions from "../Componets/RecentTransactions";
import NoTransactions from "../Componets/NoTransactions";
import CategoryBarChart from "../Componets/BarChart";

const DashBoard = () => {
  const [transaction, setTransaction] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [balance, setBalance] = useState(0);
  const [expensBD, setExpnseBD] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    const existingTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];
    setTransaction(existingTransactions);

    let income = 0;

    let expense = 0;
    let categoryBD = {};
    for (let tx of existingTransactions) {
      if (tx.type == "Expense") {
        categoryBD[tx.category] = tx.amount;
        expense += tx.amount;
      } else {
        income += tx.amount;
      }
      setExpnseBD(categoryBD);
    }
    setTotalExpense(expense);
    setTotalIncome(income);
    setBalance(income - expense);
  }, []);
  return (
    <div className="dashboard">
      <div className="dashboard-inner">
        <h2>Dashboard</h2>
        <button
          className="add-transaction"
          onClick={() => navigate("/add-transaction")}
        >
          + Add Transaction
        </button>
      </div>
      <TransactoinCards
        income={totalIncome}
        expense={totalExpense}
        balance={balance}
      ></TransactoinCards>

      <div className="transactions-chart-row">
        <div className="transactions half-width">
          <h3>Recent Transactions</h3>
          {transaction.length == 0 ? (
            <NoTransactions />
          ) : (
            <RecentTransactions transactions={transaction} />
          )}
        </div>
        {transaction.length > 0 && (
          <CategoryBarChart categories={expensBD}></CategoryBarChart>
        )}
      </div>
    </div>
  );
};

export default DashBoard;
