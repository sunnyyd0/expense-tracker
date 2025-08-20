import React, { useEffect, useState } from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { format } from "date-fns";
import { Pie } from "react-chartjs-2";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  ArcElement,
  Legend,
} from "chart.js";
import NoTransactions from "../Componets/NoTransactions";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// Register chart components
ChartJS.register(ArcElement, Tooltip, Legend);

const Report = () => {
  const [transaction, setTransaction] = useState([]);
  const [montylyData, setMD] = useState([]);
  const [date, setDate] = useState("Month-year");
  const [totalEx, setEx] = useState(0);
  const [totalInc, setInc] = useState(0);
  const [chartData, setChartData] = useState(null);
  const [chartOptions, setChartOptions] = useState({});
  const [barChart, setBarChart] = useState({});

  const pieChart = (monthData) => {
    const lab = monthData.map((tx) => tx.category);
    const amount = monthData.map((tx) => tx.amount);

    setChartData({
      labels: lab,
      datasets: [
        {
          label: "Spending by Category",
          data: amount,
          backgroundColor: [
            "#FF6384",
            "#36A2EB",
            "#FFCE56",
            "#4BC0C0",
            "#9966FF",
          ],
          borderWidth: 1,
        },
      ],
    });

    setChartOptions({
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    });
  };

  useEffect(() => {
    const existingTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];
    setTransaction(existingTransactions);
  }, []);
  const barChartFun = (totalInc, totalEx) => {
    const barChartData = {
      labels: ["Income", "Expense"],
      datasets: [
        {
          label: "Amount",
          data: [totalInc, totalEx],
          backgroundColor: ["#36A2EB", "#FF6384"],
          borderRadius: 8,
        },
      ],
    };

    const barChartOptions = {
      responsive: true,
      maintainAspectRatio: false, // allow custom height
      plugins: {
        legend: { display: true },
        title: {
          display: true,
          text: "Income vs Expense",
          font: {
            size: 18,
          },
          padding: {
            top: 10,
            bottom: 20,
          },
          color: "#333", // Optional: change title color
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1000,
            maxTicksLimit: 5, // optional: adjust as per your data range
          },
        },
      },
    };
    setBarChart({ barChartData, barChartOptions });
  };

  const handleDateChange = (val) => {
    const d = format(val.$d || val, "yyyy-MM-dd"); // safer for Dayjs
    const monthKey = format(new Date(d), "yyyy-MM");

    const monthData = transaction.filter(
      (tx) =>
        format(new Date(tx.date), "yyyy-MM") === monthKey &&
        tx.type === "Expense"
    );
    let inc = 0,
      exp = 0;
    for (let tx of transaction) {
      if (
        format(new Date(tx.date), "yyyy-MM") === monthKey &&
        tx.type == "Income"
      ) {
        inc += tx.amount;
      }
    }

    for (let tx of monthData) {
      if (tx.type === "Expense") {
        exp += tx.amount;
      }
    }

    setEx(exp);
    setInc(inc);
    setMD(monthData);
    setDate(monthKey);
    pieChart(monthData);
    barChartFun(inc, exp);
  };

  return (
    <div>
      <h1>Expense Report {date}</h1>
      <div>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker
              onChange={handleDateChange}
              label="Month and Year"
              views={["month", "year"]}
            />
          </DemoContainer>
        </LocalizationProvider>

        <div className="summary-cards">
          <div className="income-card">
            <p>Total Income</p>
            <h3 className="income">₹{totalInc}</h3>
          </div>
          <div className="expense-card">
            <p>Total Expense</p>
            <h3 className="expense">₹{totalEx}</h3>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "4rem",
            justifyContent: "space-around",
          }}
        >
          {" "}
          <div className="card">
            <h2>Category wise Expense BreakDown</h2>{" "}
            {transaction.length != 0 ? (
              montylyData.length > 0 ? (
                chartData ? (
                  <div
                    style={{ width: "400px", height: "400px", margin: "auto" }}
                  >
                    <Pie data={chartData} options={chartOptions} />
                  </div>
                ) : (
                  <p>Please select a month to view the chart.</p>
                )
              ) : (
                <NoTransactions></NoTransactions>
              )
            ) : (
              <NoTransactions></NoTransactions>
            )}
          </div>
          <div className="card">
            {montylyData.length > 0 ? (
              barChart.barChartData && (
                <div
                  style={{ width: "400px", height: "400px", margin: "auto" }}
                >
                  <Bar
                    data={barChart.barChartData}
                    options={barChart.barChartOptions}
                  />
                </div>
              )
            ) : (
              <NoTransactions></NoTransactions>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
