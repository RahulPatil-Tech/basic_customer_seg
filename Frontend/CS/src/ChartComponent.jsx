import React from "react";
import { Scatter } from "react-chartjs-2";
import {
  Chart as ChartJS,
  PointElement,
  LinearScale,
  Tooltip,
  Title,
  Legend,
} from "chart.js";

ChartJS.register(PointElement, LinearScale, Tooltip, Title, Legend);

function ChartComponent({ labels }) {
  const uniqueLabels = [...new Set(labels)];
  const colors = [
    "rgba(75,192,192,1)",
    "rgba(255,99,132,1)",
    "rgba(255,206,86,1)",
    "rgba(54,162,235,1)",
    "rgba(153,102,255,1)",
    "rgba(255,159,64,1)",
  ];

  const data = {
    datasets: [
      {
        label: "Clustered Customers",
        data: labels.map((label, i) => ({
          x: i,
          y: label,
        })),
        backgroundColor: labels.map(
          (label) => colors[uniqueLabels.indexOf(label) % colors.length]
        ),
        pointRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Customer Segmentation Clusters",
      },
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `Customer ${ctx.parsed.x}: Cluster ${ctx.parsed.y}`,
        },
      },
    },
    scales: {
      x: { title: { display: true, text: "x: (Customer Index)" } },
      y: {
        title: { display: true, text: "y: (Cluster Label)" },
        ticks: { stepSize: 1, precision: 0 },
      },
    },
  };

  return (
    <div style={{ maxWidth: 700, margin: "20px auto" }}>
      <Scatter data={data} options={options} />
    </div>
  );
}

export default ChartComponent;
