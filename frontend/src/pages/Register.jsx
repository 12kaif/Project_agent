import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiMethods } from "../hooks/useApi";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiMethods.register(form);
      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (err) {
      setError(err?.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-darker">
      <div className="w-full max-w-md bg-cyber-dark border border-cyber-gray/30 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Create Account
        </h2>

        {error && (
          <p className="mb-4 text-sm text-red-400 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-cyber-darker/60 border border-cyber-gray/30 rounded-lg text-white"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-cyber-darker/60 border border-cyber-gray/30 rounded-lg text-white"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-cyber-darker/60 border border-cyber-gray/30 rounded-lg text-white"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-cyber-cyan/20 text-cyber-cyan rounded-lg hover:bg-cyber-cyan/30 transition-all"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-cyber-gray">
          Already have an account?{" "}
          <Link to="/login" className="text-cyber-cyan hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
