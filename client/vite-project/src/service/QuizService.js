import api from "./api";

const API_URL = "http://localhost:8080/quiz";


export const getAllQuizzes = () => {
    return api.get(`${API_URL}/all`);
}; 

export const getMyQuizzes = () => {
    return api.get("/quiz/user-quizess");
};

export const createQuiz = (data) => {
    return api.post(`${API_URL}/create`, data);
};

export const getQuizQuestions = (id) => {
    return api.get(`/quiz/get/${id}`);
};

export const submitQuiz = (id, responses) => {
    return api.post(`${API_URL}/submit/${id}`, responses);
};