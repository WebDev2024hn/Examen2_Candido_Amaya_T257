"use client";

import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { fetchPromedioCategoria } from "../../Servicios/api";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function Promedio() {

    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: "Promedio de precio por categoría (USD)",
            data: [] as number[],
            borderColor: "blue",
            backgroundColor: "lightblue"
        }]
    });

    const options = {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: "Promedio de productos por categoría"
            }
        }
    };

    useEffect(() => {
        fetchPromedioCategoria().then((data) => {
            setCharData({
                labels: data.map((item: any) => item.categorycode),
                datasets: [{
                    label: "Promedio de precio por categoría (USD)",
                    data: data.map((item: any) => Number(item.promedio)),
                    borderColor: "blue",
                    backgroundColor: "lightblue"
                }]
            });
        });
    }, []);

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Promedio de precio por categoría
            </h2>

            <Line data={charData} options={options} />
        </div>
    );
}