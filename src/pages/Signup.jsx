import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    // Add real signup logic later
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-orange-50 overflow-hidden">
      
      {/* Random Food Background */}
      <div className="absolute inset-0 pointer-events-none opacity-15 text-5xl">
        <span className="absolute top-10 left-16 rotate-12">🍕</span>
        <span className="absolute top-40 right-24 -rotate-6 text-6xl">🍔</span>
        <span className="absolute bottom-32 left-20 rotate-45 text-4xl">🍟</span>
        <span className="absolute top-1/3 left-1/2 -rotate-12 text-6xl">🌮</span>
        <span className="absolute bottom-20 right-16 rotate-6">🍜</span>
        <span className="absolute top-24 right-1/3 -rotate-45 text-4xl">🍩</span>
        <span className="absolute bottom-40 left-1/3 rotate-12 text-6xl">🍗</span>
        <span className="absolute top-2/3 right-1/4 -rotate-12 text-5xl">🥗</span>
      </div>

      {/* Signup Card */}
      <div className="relative bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-orange-100">
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-semibold text-red-500/80">
            TekMeals
          </h1>
          <p className="text-sm text-orange-500/70">
            Create Admin Account
          </p>
        </div>

        <h2 className="text-lg font-medium text-center mb-6 text-red-500/70">
          Sign Up
        </h2>

        <form onSubmit={handleSignup} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-red-500/70 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-red-500/70 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="admin@tekmeals.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-red-500/70 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-red-500/70 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white/90 py-2 rounded-lg font-medium hover:scale-[1.02] transition"
          >
            Create Account
          </button>
        </form>

        {/* Login Redirect */}
        <div className="text-center text-sm mt-6 text-orange-500/80">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="font-medium text-red-500/80 hover:text-red-600 transition"
          >
            Sign In
          </button>
        </div>

        <p className="text-xs text-center text-orange-400/70 mt-6">
          © 2026 TekMeals
        </p>
      </div>
    </div>
  );
};

export default Signup;
