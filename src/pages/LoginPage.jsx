import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Get redirect path from query param
  const params = new URLSearchParams(location.search);
  const redirectPath = params.get("redirect") || "/advanced/:tribe";

  // Clear previous login
  useEffect(() => {
    localStorage.removeItem("user");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) return alert("Please enter email and password");

    if (isSignup) {
      if (!name) return alert("Please enter your name");
      if (password !== confirmPassword)
        return alert("Passwords do not match!");
    }

    setLoading(true);

    const url = isSignup
      ? "http://127.0.0.1:8000/api/register"
      : "http://127.0.0.1:8000/api/login";

    try {
      const res = await axios.post(
        url,
        isSignup ? { name, email, password } : { email, password }
      );

      const data = res.data;
      setLoading(false);

      if (data.status === "success") {
        if (!isSignup) {
          // ✅ Save user and navigate to redirect path
          localStorage.setItem(
            "user",
            JSON.stringify({
              token: data.token,
              user: data.user,
            })
          );
          navigate(redirectPath); // <-- redirect after login
        } else {
          alert("Signup successful! Please login.");
          setIsSignup(false);
          setName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
        }
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      setLoading(false);
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Server error, check Laravel logs.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">
          {isSignup ? "Sign Up" : "Login"}
        </h1>

        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded mb-3"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          required
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 border rounded mb-3"
            required
          />
        )}

        <button
          type="submit"
          className={`w-full py-2 rounded text-white ${
            isSignup
              ? "bg-green-600 hover:bg-green-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={loading}
        >
          {loading
            ? isSignup
              ? "Signing Up..."
              : "Logging In..."
            : isSignup
            ? "Sign Up"
            : "Login"}
        </button>

        <p className="mt-4 text-center text-sm">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <span
            onClick={() => {
              setIsSignup(!isSignup);
              setName("");
              setEmail("");
              setPassword("");
              setConfirmPassword("");
            }}
            className="text-blue-600 cursor-pointer font-semibold"
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
