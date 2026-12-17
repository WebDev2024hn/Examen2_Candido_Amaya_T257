import axios from "axios";

const API_URL = "http://localhost:5000";

export const fetchPromedioCategoria = async () => {
    const response = await axios.get(`${API_URL}/promedio-por-categoria`);
    return response.data;
}

export const fetchCantidadMarca = async () => {
    const response = await axios.get(`${API_URL}/cantidad-por-marca`);
    return response.data;
}
