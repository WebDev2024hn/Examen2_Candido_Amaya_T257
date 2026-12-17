"use client";

import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title
} from "chart.js";

import { fetchCantidadMarca } from "../../Servicios/api";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    Title
);

export default function Marcas() {

    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: "Cantidad de productos",
            data: [] as number[],
            backgroundColor: [
                "red",
                "blue",
                "green",
                "orange",
                "purple",
                "yellow",
                "pink"
            ]
        }]
    });

    const options = {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: "Cantidad de productos por marca"
            }
        }
    };

    useEffect(() => {
        fetchCantidadMarca().then((data) => {
            setCharData({
                labels: data.map((item: any) => item.familycode),
                datasets: [{
                    label: "Cantidad de productos",
                    data: data.map((item: any) => Number(item.cantidad)),
                    backgroundColor: [
                        "red",
                        "blue",
                        "green",
                        "orange",
                        "purple",
                        "yellow",
                        "pink"
                    ]
                }]
            });
        });
    }, []);

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Cantidad de productos por marca
            </h2>

            <Pie data={charData} options={options} />
        </div>
    );
}