import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Transaction.css";
import NoTransactions from "../Componets/NoTransactions";

const Transaction = () => {
  const [transaction, setTransaction] = useState([]);
  const navigate = useNavigate();
  const categoryEmojis = {
    Salary: "💰",
    Groceries: "🛒",
    Dining: "🍽",
    Transport: "🚗",
    Entertainment: "🎭",
    Others: "📝",
  };
  useEffect(() => {
    const existingTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];
    setTransaction(existingTransactions);
  }, []);
  const transactions = JSON.parse(localStorage.getItem("transactions"));
  const hadnleEdit = (index) => {
    const editTransaction = transactions[index];
    navigate("/add-transaction", {
      state: { transaction: { ...editTransaction, index } },
    });
  };
  function handleDelete(index) {
    const updatedTransactions = transaction.filter((data, i) => i !== index);
    setTransaction(updatedTransactions);
    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));
  }
  return (
    <div className="transactions-container">
      <h2>All Transactions</h2>
      {transaction.length == 0 ? (
        <NoTransactions />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index}>
                <td>
                  {categoryEmojis[tx.category]} {tx.category}
                </td>
                <td>{tx.description || "No Description"}</td>
                <td className={tx.type == "Income" ? "income" : "expense"}>
                  {tx.amount.toLocaleString("en-In", {
                    style: "currency",
                    currency: "INR",
                  })}
                </td>
                <td>{tx.date}</td>
                <td>{tx.type}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => hadnleEdit(index)}
                      className="edit-btn"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => {
                        handleDelete(index);
                      }}
                      className="delete-btn"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Transaction;
