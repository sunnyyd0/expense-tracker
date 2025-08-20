import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const CategoryBarChart = ({ categories }) => {
  const labels = Object.keys(categories);
  const values = Object.values(categories);

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Expense Amount",
        data: values,
        backgroundColor: [
          "#36A2EB", // blue
          "#FF6384", // red
          "#FFCE56", // yellow
          "#4BC0C0", // teal
          "#9966FF", // purple
          "#FF9F40", // orange
          "#2ECC71", // green],
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Expenses by Category" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1000,
          maxTicksLimit: 5,
        },
      },
    },
  };

  return (
    <div style={{ width: "700px", height: "400px", margin: "auto" }}>
      <Bar options={options} data={data} />
    </div>
  );
};

export default CategoryBarChart;
