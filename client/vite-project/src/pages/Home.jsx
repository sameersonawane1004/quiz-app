import { useEffect, useState } from "react";
import QuizCard from "../components/QuizCard";
import { getMyQuizzes } from "../service/QuizService";

const Home = () => {

    const [quizzes, setQuizzes] = useState([]);
    

    useEffect(() => {

        const fetchQuizzes = async () => {

            try {

                const response = await getMyQuizzes();

                setQuizzes(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchQuizzes();

    },[]); 
    
    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10">

            <div className="mx-auto max-w-5xl">

                <h1 className="mb-2 text-3xl font-bold text-slate-900">
                    Available Quizzes
                </h1>

                <p className="mb-8 text-slate-500">
                    Choose a quiz and test your knowledge.
                </p>

                <div className="space-y-4">

                    {quizzes.map((quiz) => (
                        <QuizCard
                            key={quiz.id}
                            quiz={quiz}
                        />
                    ))}

                </div>

            </div>

        </div>
    );
};

export default Home;