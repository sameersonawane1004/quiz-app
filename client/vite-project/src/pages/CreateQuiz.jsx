import { useEffect, useState } from "react";
import { createQuiz } from "../service/QuizService";
import { useNavigate } from "react-router-dom";
import { getCategories } from "./../service/questionService";

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [numQ, setNumQ] = useState("");
  const [difficultlevel, setDifficultlevel] = useState("");
  const [categories, setCategories] = useState([]);

  const data = {
    title: title,
    category: category,
    numQ: Number(numQ),
    difficultlevel: difficultlevel,
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    loadCategories();
  }, []);

  const handleCreateQuiz = async (e) => {
    e.preventDefault();

    try {
      const response = await createQuiz(data);

      console.log(response.data);

      alert("Quiz created successfully! 🎉");

      //clear form
      setCategory("");
      setNumQ("");
      setTitle("");
      setDifficultlevel("");

      //go home page
      navigate("/home");
    } catch (error) {
      console.log(error);
      alert("Failed to create quiz");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-900">Create Quiz</h1>

        <p className="mb-8 text-slate-500">Create a new quiz for your users.</p>

        <form
          onSubmit={handleCreateQuiz}
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          {/* Quiz Title */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Quiz Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter quiz title"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            >
              <option value="">Select Category</option>

              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Level */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Difficulty Level
            </label>

            <select
              value={difficultlevel}
              onChange={(e) => setDifficultlevel(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            >
              <option value="">Select Difficulty Level</option>

              <option value="Easy">Easy</option>

              <option value="Medium">Medium</option>

              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Number of Questions */}
          <div className="mb-7">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Number of Questions
            </label>

            <input
              type="number"
              min="1"
              value={numQ}
              onChange={(e) => setNumQ(e.target.value)}
              placeholder="Enter number of questions"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Create Quiz
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;
