import axios from "axios";

const TABLES_URL = "http://localhost:5000/api/v1/tables/";

export const fetchTablesData = async (token, filter={}) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: filter, // Convierte el objeto en un parámetro en al URL
    };
    const response = await axios.get(TABLES_URL, config);
    return response.data;
  } catch (error) {
    console.error('Ha ocurrido un error al cargar las mesas.', error);
    return Promise.reject(error.response?.data.message || "Error desconocido al intentar obtener las mesas del restaurante.");
  }
};

export const fetchUpdateTableStatus = async (token, tableId, newData) => { // newData is an Object
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.patch(
      TABLES_URL + tableId + "/status",
      newData,
      config
    );
    return response.data;
  } catch (error) {
    console.error('Ha ocurrido un error al actualizar la mesa: ', error);
    return Promise.reject(error.response?.data.message || "Error desconocido al intentar actualizar la mesa.");
  }
};

export const fetchCreateTable = async (token, body) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.post(TABLES_URL, body, config);
    return response.data;
  } catch (error) {
    console.error('Error al intentar crear la mesa: ', error);
    return Promise.reject(error.response?.data.message || "Error desconocido al intentar crear la mesa.");
  }
}
