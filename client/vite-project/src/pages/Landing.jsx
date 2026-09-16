import { useState } from "react";
import Login from "../components/Login";
import Register from "../components/Register";

const Landing = () => {

    const [showRegister, setShowRegister] = useState(false);

    return (
        <div className="min-h-screen flex bg-gray-100">

            {/* LEFT SIDE */}
            <div className="hidden md:flex md:w-1/2 bg-blue-600 text-white items-center justify-center p-12">

                <div className="max-w-lg">

                    <h1 className="text-5xl font-bold mb-6">
                        QuizApp
                    </h1>

                    <h2 className="text-3xl font-semibold mb-5">
                        Test Your Knowledge
                    </h2>

                    <p className="text-lg text-blue-100 leading-relaxed mb-8">
                        Improve your knowledge by solving quizzes
                        from different categories. Practice questions,
                        test your skills and check your performance.
                    </p>

                    <div className="space-y-5">

                        <div className="flex gap-3">
                            <span>✓</span>
                            <p>Multiple quiz categories</p>
                        </div>

                        <div className="flex gap-3">
                            <span>✓</span>
                            <p>Practice unlimited questions</p>
                        </div>

                        <div className="flex gap-3">
                            <span>✓</span>
                            <p>Get your score instantly</p>
                        </div>

                        <div className="flex gap-3">
                            <span>✓</span>
                            <p>Track your performance</p>
                        </div>

                    </div>

                </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-6">

                <div className="w-full max-w-md">

                    {showRegister ? (

                        <Register
                            onLogin={() => setShowRegister(false)}
                        />

                    ) : (

                        <Login
                            onRegister={() => setShowRegister(true)}
                        />

                    )}

                </div>

            </div>

        </div>
    );
};

export default Landing;