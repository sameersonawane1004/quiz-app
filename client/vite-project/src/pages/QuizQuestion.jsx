import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import QuizQuestionCard from "../components/QuizQuestionCard";
import { getQuizQuestions,submitQuiz } from "../service/QuizService";

const QuizQuestion = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);

    const [answers, setAnswers] = useState({});

    const [loading, setLoading] = useState(true);

    const [score, setScore]=useState(null);

    // Get questions
    useEffect(() => {

        const fetchQuestions = async () => {

            try {

                const response = await getQuizQuestions(id);

                setQuestions(response.data);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }
        };

        fetchQuestions();

    }, [id]);


    // Store selected answer
    const handleAnswerChange = (questionId, answer) => {

        setAnswers((previousAnswers) => ({
            ...previousAnswers,
            [questionId]: answer
        }));

    };


    // Submit quiz
    const handleSubmit = async () => {

        try {

            const responses = questions.map((question) => ({
                id: question.id,
                response: answers[question.id] || ""
            }));

            const response = await submitQuiz(id, responses);

            console.log("Score:", response.data);

             setScore(response.data);

        } catch (error) {

            console.log(error);

        }
    };


    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <p className="text-lg font-medium text-slate-600">
                    Loading Quiz...
                </p>
            </div>
        );
    }

    if(score !== null){
        const totalQuestions=questions.length;

        const percentage=totalQuestions>0 ?((score/totalQuestions)*100).toFixed(1):0;

        return (
            <div className="min-h-screen bg-slate-50 px-4 py-10">

                <div className="mx-auto flex min-h-[80vh] max-w-2xl items-center justify-center">

                    <div className="w-full rounded-2xl bg-white p-8 text-center shadow-lg">

                        {/* Result Header */}
                        <div className="mb-6">

                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">

                                <span className="text-3xl">
                                    🎉
                                </span>

                            </div>

                            <h1 className="text-3xl font-bold text-slate-900">
                                Quiz Completed!
                            </h1>

                            <p className="mt-2 text-slate-500">
                                Great job! Here is your result.
                            </p>

                        </div>


                        {/* Score */}
                        <div className="mx-auto mb-8 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-indigo-50">

                            <p className="text-4xl font-bold text-indigo-600">
                                {score}
                                <span className="text-xl text-slate-400">
                                    /{totalQuestions}
                                </span>
                            </p>

                            <p className="mt-1 text-sm font-medium text-slate-500">
                                Your Score
                            </p>

                        </div>


                        {/* Result Details */}
                        <div className="mb-8 grid grid-cols-2 gap-4">

                            <div className="rounded-xl bg-green-50 p-5">

                                <p className="text-sm font-medium text-slate-500">
                                    Correct Answers
                                </p>

                                <p className="mt-2 text-2xl font-bold text-green-600">
                                    {score}
                                </p>

                            </div>


                            <div className="rounded-xl bg-blue-50 p-5">

                                <p className="text-sm font-medium text-slate-500">
                                    Percentage
                                </p>

                                <p className="mt-2 text-2xl font-bold text-blue-600">
                                    {percentage}%
                                </p>

                            </div>

                        </div>


                        {/* Message */}
                        <p className="mb-8 text-slate-600">

                            {percentage >= 80
                                ? "Excellent performance! 🚀"
                                : percentage >= 60
                                    ? "Good job! Keep practicing. 👍"
                                    : "Keep practicing and try again! 💪"
                            }

                        </p>


                        {/* Back Home */}
                        <button
                            onClick={() => navigate("/home")}
                            className="
                                w-full
                                rounded-xl
                                bg-indigo-600
                                px-6
                                py-3
                                font-semibold
                                text-white
                                shadow-sm
                                transition
                                hover:bg-indigo-700
                                active:scale-95
                            "
                        >
                            Back to Home
                        </button>

                    </div>

                </div>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10">

            <div className="mx-auto max-w-4xl">

                {/* Page Header */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-900">
                        Quiz
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Answer all questions and submit your quiz.
                    </p>

                </div>


                {/* Questions */}
                <div className="space-y-5">

                    {questions.map((question, index) => (

                        <QuizQuestionCard
                            key={question.id}
                            question={question}
                            questionNumber={index + 1}
                            selectedAnswer={answers[question.id]}
                            onAnswerChange={handleAnswerChange}
                        />

                    ))}

                </div>


                {/* Submit Section */}
                <div className="mt-8 flex justify-end">

                    <button
                        onClick={handleSubmit}
                        className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
                    >
                        Submit Quiz
                    </button>

                </div>

            </div>

        </div>
    );
};

export default QuizQuestion;