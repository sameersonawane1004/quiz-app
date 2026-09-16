import api from "./api";

export const getCategories = async () => {
    const response = await api.get("/question/categories");
    return response.data;
};