import axios from "axios";

const MENU_URL = "http://localhost:5000/api/v1/menu/";

const getAuthConfig = (token, extra={}) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
  ...extra,
})

export const fetchMenuCategories = async (token) => {
  try {
    const config = getAuthConfig(token);
    const response = await axios.get(MENU_URL + "categories", config);
    return response.data;
  } catch (error) {
    console.error("Ha ocurrido un error al cargar las categorias.", error);
    return Promise.reject(
      error.response?.data.message || "Error al intentar obtener categorías"
    );
  }
};

export const fetchMenuItems = async (token, filters={}) => {
  try {
    const config = getAuthConfig(token, {params: filters});
    const response = await axios.get(MENU_URL, config)
    return response.data;
  } catch (error) {
    console.error("Ha ocurrido un error al intentar obtener los items del menú.", error);
    return Promise.reject(
      error.response?.data.message || "Error al intentar obtener los items del menú."
    );
  }
}
