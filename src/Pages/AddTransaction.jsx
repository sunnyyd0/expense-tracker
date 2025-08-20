import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "../styles/AddTransaction.css";
const AddTransaction = () => {
  const [type, setType] = useState("Expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [transaction, setTransaction] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const existingTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];
    setTransaction(existingTransactions);
    if (location.state && location.state.transaction) {
      const transaction = location.state.transaction;
      setType(transaction.type);
      setAmount(transaction.amount);
      setCategory(transaction.category);
      setDescription(transaction.description);
      setDate(transaction.date);
      setEditIndex(transaction.index);
    }
  }, [location]);

  function handlTransanction() {
    console.log(type, amount, description, date, category);
    if (!amount || !category || !date) {
      return alert("Please fill all the fields!!");
    }
    const currentTransaction = {
      type: type,
      amount: parseFloat(amount),
      category,
      description,
      date,
    };
    let newTransactions;
    if (editIndex == null) {
      newTransactions = [...transaction, currentTransaction];
    } else {
      newTransactions = [...transaction];
      newTransactions[editIndex] = currentTransaction;
    }

    console.log(transaction);
    setTransaction(newTransactions);
    console.log(newTransactions);

    localStorage.setItem("transactions", JSON.stringify(newTransactions));
    if (editIndex !== null) {
      alert(`${type} updated successfully!!`);
    } else {
      alert(`${type} added successfully!!`);
    }
    setDescription("");
    setCategory("");
    setDate("");
    setType("Expense");
    setAmount("");
  }

  return (
    <div className="add-transaction-container">
      <h2>Add Transaction</h2>
      <div className="transaction-box">
        <div className="transaction-type">
          <label>
            <input
              onChange={(e) => setType(e.target.value)}
              checked={type === "Expense"}
              type="radio"
              value="Expense"
            />{" "}
            Expense
          </label>
          <label>
            <input
              onChange={(e) => setType(e.target.value)}
              checked={type === "Income"}
              type="radio"
              value="Income"
            />{" "}
            Income
          </label>
        </div>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          placeholder="Amount (₹)"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select a category</option>
          <option value="Salary">Salary</option>
          <option value="Groceries">Groceries</option>
          <option value="Dining">Dining</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Others">Others</option>
        </select>
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        ></textarea>
        <input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          type="date"
        />
        <button onClick={handlTransanction}>
          {editIndex == null ? "Add Transaction" : "Update Transaction"}
        </button>
      </div>
    </div>
  );
};

export default AddTransaction;
