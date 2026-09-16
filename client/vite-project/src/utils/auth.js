export const isAuthenticated = () => {
    const token = localStorage.getItem("accessToken");

    return !!token;
};

export const getToken = () => {
    return localStorage.getItem("accessToken");
};

export const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("username");
};