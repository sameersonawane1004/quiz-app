import { useNavigate } from "react-router-dom";

const QuizCard = ({ quiz }) => {

    const navigate = useNavigate();

    const handleStartQuiz = () => {
        navigate(`/quiz/${quiz.id}`);
    };

    return (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">

            {/* Quiz Information */}
            <div className="min-w-0">

                {/* Title */}
                <h2 className="truncate text-xl font-bold text-slate-900">
                    {quiz.title}
                </h2>

                {/* Quiz Details */}
                <div className="mt-3 flex items-center gap-6 text-sm">

                    {/* Category */}
                    <div>
                        <span className="text-slate-400">
                            Category
                        </span>

                        <p className="mt-1 font-semibold text-indigo-600">
                            {quiz.category}
                        </p>
                    </div>

                    {/* Number of Questions */}
                    <div>
                        <span className="text-slate-400">
                            Questions
                        </span>

                        <p className="mt-1 font-semibold text-slate-700">
                            {quiz.numQ}
                        </p>
                    </div>

                    {/* Difficulty */}
                    <div>
                        <span className="text-slate-400">
                            Difficulty
                        </span>

                        <p className="mt-1 font-semibold text-slate-700">
                            {quiz.difficultlevel}
                        </p>
                    </div>

                </div>

            </div>

            {/* Start Quiz Button */}
            <button
                onClick={handleStartQuiz}
                className="ml-6 shrink-0 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md active:scale-95"
            >
                Start Quiz
            </button>

        </div>
    );
};

export default QuizCard;