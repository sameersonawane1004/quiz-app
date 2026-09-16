import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../service/AuthService";

const Login = ({ onRegister }) => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });
    };

    const validate = () => {

        const newErrors = {};

        if (!formData.email.trim()) {

            newErrors.email = "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {

            newErrors.email = "Enter a valid email";
        }

        if (!formData.password) {

            newErrors.password = "Password is required";

        } else if (formData.password.length < 6) {

            newErrors.password =
                "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) {
        return;
    }

    try {

        setLoading(true);

        const response = await loginUser(formData);

        console.log("Login response:", response.data);

        // Store JWT access token
        localStorage.setItem(
            "accessToken",
            response.data.accessToken
        );

        // Store username
        if (response.data.username) {

            localStorage.setItem(
                "username",
                response.data.username
            );
        }

        // Navigate to home
        navigate("/home");

    } catch (error) {

        setErrors({
            server:
                error.response?.data?.message ||
                "Invalid email or password"
        });

    } finally {

        setLoading(false);
    }
};

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="text-center mb-7">

                <h2 className="text-3xl font-bold text-gray-800">
                    Welcome Back
                </h2>

                <p className="text-gray-500 mt-2">
                    Login to continue to QuizApp
                </p>

            </div>

            {/* SERVER ERROR */}

            {errors.server && (

                <div className="bg-red-100 border border-red-300
                                text-red-600 px-4 py-3 rounded-lg mb-5">

                    {errors.server}

                </div>

            )}

            <form onSubmit={handleSubmit}>

                {/* EMAIL */}

                <div className="mb-5">

                    <label className="block font-medium mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 border rounded-lg
                                   focus:outline-none focus:ring-2
                                   focus:ring-blue-500"
                    />

                    {errors.email && (

                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>

                    )}

                </div>

                {/* PASSWORD */}

                <div className="mb-6">

                    <label className="block font-medium mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full px-4 py-3 border rounded-lg
                                   focus:outline-none focus:ring-2
                                   focus:ring-blue-500"
                    />

                    {errors.password && (

                        <p className="text-red-500 text-sm mt-1">
                            {errors.password}
                        </p>

                    )}

                </div>

                {/* LOGIN */}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3
                               rounded-lg font-semibold
                               hover:bg-blue-700
                               disabled:bg-gray-400"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            {/* REGISTER */}

            <div className="text-center mt-7">

                <p className="text-gray-600">

                    Don't have an account?{" "}

                    <button
                        type="button"
                        onClick={onRegister}
                        className="text-blue-600 font-semibold
                                   hover:underline"
                    >
                        Register
                    </button>

                </p>

            </div>

        </div>
    );
};

export default Login;