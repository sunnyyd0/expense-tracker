import React from "react";

const RecentTransactions = ({ transactions }) => {
  const categoryEmojis = {
    Salary: "💰",
    Groceries: "🛒",
    Dining: "🍽",
    Transport: "🚗",
    Entertainment: "🎭",
    Others: "📝",
  };
  return (
    <>
      <ul>
        {transactions
          .slice(-8)
          .reverse()
          .map((tx, ind) => (
            <li key={ind}>
              {" "}
              <span className="transaction-category">
                {categoryEmojis[tx.category]} {tx.category}
              </span>
              <span
                className={`transaction-amount ${
                  tx.type === "Income" ? "income" : "expense"
                }`}
              >
                ₹{tx.amount.toLocaleString()}
              </span>
            </li>
          ))}
      </ul>
    </>
  );
};

export default RecentTransactions;
