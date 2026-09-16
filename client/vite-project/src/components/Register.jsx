import { useState } from "react";
import { registerUser } from "../service/AuthService";

const Register = ({ onLogin }) => {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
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

        // Username
        if (!formData.username.trim()) {

            newErrors.username =
                "Username is required";

        } else if (formData.username.length < 3) {

            newErrors.username =
                "Username must be at least 3 characters";
        }

        // Email
        if (!formData.email.trim()) {

            newErrors.email =
                "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {

            newErrors.email =
                "Enter a valid email";
        }

        // Password
        if (!formData.password) {

            newErrors.password =
                "Password is required";

        } else if (formData.password.length < 6) {

            newErrors.password =
                "Password must be at least 6 characters";
        }

        // Confirm Password
        if (!formData.confirmPassword) {

            newErrors.confirmPassword =
                "Please confirm your password";

        } else if (
            formData.password !== formData.confirmPassword
        ) {

            newErrors.confirmPassword =
                "Passwords do not match";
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

            await registerUser({
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            alert("Registration successful!");

            // Show Login component
            onLogin();

        } catch (error) {

            setErrors({
                server:
                    error.response?.data?.message ||
                    "Registration failed"
            });

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="text-center mb-7">

                <h2 className="text-3xl font-bold text-gray-800">
                    Create Account
                </h2>

                <p className="text-gray-500 mt-2">
                    Create your QuizApp account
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

                {/* USERNAME */}

                <div className="mb-4">

                    <label className="block font-medium mb-2">
                        Username
                    </label>

                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter username"
                        className="w-full px-4 py-3 border rounded-lg
                                   focus:outline-none focus:ring-2
                                   focus:ring-blue-500"
                    />

                    {errors.username && (

                        <p className="text-red-500 text-sm mt-1">
                            {errors.username}
                        </p>

                    )}

                </div>

                {/* EMAIL */}

                <div className="mb-4">

                    <label className="block font-medium mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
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

                <div className="mb-4">

                    <label className="block font-medium mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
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

                {/* CONFIRM PASSWORD */}

                <div className="mb-6">

                    <label className="block font-medium mb-2">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm password"
                        className="w-full px-4 py-3 border rounded-lg
                                   focus:outline-none focus:ring-2
                                   focus:ring-blue-500"
                    />

                    {errors.confirmPassword && (

                        <p className="text-red-500 text-sm mt-1">
                            {errors.confirmPassword}
                        </p>

                    )}

                </div>

                {/* REGISTER */}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3
                               rounded-lg font-semibold
                               hover:bg-blue-700
                               disabled:bg-gray-400"
                >
                    {loading
                        ? "Creating Account..."
                        : "Register"
                    }
                </button>

            </form>

            {/* LOGIN */}

            <div className="text-center mt-7">

                <p className="text-gray-600">

                    Already have an account?{" "}

                    <button
                        type="button"
                        onClick={onLogin}
                        className="text-blue-600 font-semibold
                                   hover:underline"
                    >
                        Login
                    </button>

                </p>

            </div>

        </div>
    );
};

export default Register;