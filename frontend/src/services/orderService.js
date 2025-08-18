import axios from "axios";

const ORDER_URL = "http://localhost:5000/api/v1/orders/";

const getAuthConfig = (token, extra={}) => ({
    headers: {
        Authorization: `Bearer ${token}`,
    },
    ...extra,
})

export const fetchOrders = async (token, filters) => {
    try {
        const config = getAuthConfig(token, filters);
        const response = await axios.get(ORDER_URL, config);
        return response.data;
    } catch (error) {
        console.error("Ha ocurrido un error al cargar las ordenes");
        return  Promise.reject(
            error.response?.data.message || "Error al intentar obtener ordenes"
        );
    }
}
