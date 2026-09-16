const QuizQuestionCard = ({
    question,
    questionNumber,
    selectedAnswer,
    onAnswerChange
}) => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            {/* Question Header */}
            <div className="mb-5 flex items-start gap-3">

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-600">
                    {questionNumber}
                </span>

                <h2 className="pt-1 text-lg font-semibold leading-7 text-slate-900">
                    {question.questionTitle}
                </h2>

            </div>


            {/* Options */}
            <div className="space-y-3">

                <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        selectedAnswer === question.option1
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                >
                    <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={question.option1}
                        checked={selectedAnswer === question.option1}
                        onChange={(e) =>
                            onAnswerChange(question.id, e.target.value)
                        }
                        className="h-4 w-4 accent-indigo-600"
                    />

                    <span className="text-sm font-medium text-slate-700">
                        {question.option1}
                    </span>
                </label>


                <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        selectedAnswer === question.option2
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                >
                    <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={question.option2}
                        checked={selectedAnswer === question.option2}
                        onChange={(e) =>
                            onAnswerChange(question.id, e.target.value)
                        }
                        className="h-4 w-4 accent-indigo-600"
                    />

                    <span className="text-sm font-medium text-slate-700">
                        {question.option2}
                    </span>
                </label>


                <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        selectedAnswer === question.option3
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                >
                    <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={question.option3}
                        checked={selectedAnswer === question.option3}
                        onChange={(e) =>
                            onAnswerChange(question.id, e.target.value)
                        }
                        className="h-4 w-4 accent-indigo-600"
                    />

                    <span className="text-sm font-medium text-slate-700">
                        {question.option3}
                    </span>
                </label>


                <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        selectedAnswer === question.option4
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                >
                    <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={question.option4}
                        checked={selectedAnswer === question.option4}
                        onChange={(e) =>
                            onAnswerChange(question.id, e.target.value)
                        }
                        className="h-4 w-4 accent-indigo-600"
                    />

                    <span className="text-sm font-medium text-slate-700">
                        {question.option4}
                    </span>
                </label>

            </div>

        </div>
    );
};

export default QuizQuestionCard;