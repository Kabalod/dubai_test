import React from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions,
} from "chart.js";
import { MergedTransactionType } from "@/api/dto";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface ChartProps {
    data?: MergedTransactionType[];
}

const MyChart: React.FC<ChartProps> = ({ data: transactions }) => {
    const chartData: ChartData<"line"> = {
        labels:
            transactions?.map((t) =>
                new Date(t.dateOfTransaction).toLocaleDateString()
            ) || [],
        datasets: [
            {
                label: "Transaction Price (AED)",
                data: transactions?.map((t) => t.actualWorth) || [],
                borderColor: "rgba(51, 92, 255, 1)",
                backgroundColor: "rgba(51, 92, 255, 0.2)",
                tension: 0.1,
                fill: false,
            },
        ],
    };

    const options: ChartOptions<"line"> = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
            },
            title: {
                display: true,
                text: "Transaction Price Dynamics",
            },
        },
    };

    return (
        <div style={{ width: "100%", maxWidth: 800, margin: "20px 0" }}>
            <Line data={chartData} options={options} />
        </div>
    );
};

export default MyChart;
