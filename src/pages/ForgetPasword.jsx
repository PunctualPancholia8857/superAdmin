import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Later: connect to backend reset API
    setSubmitted(true);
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

      {/* Card */}
      <div className="relative bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-orange-100">
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-semibold text-red-500/80">
            TekMeals
          </h1>
          <p className="text-sm text-orange-500/70">
            Password Recovery
          </p>
        </div>

        {!submitted ? (
          <>
            <h2 className="text-lg font-medium text-center mb-6 text-red-500/70">
              Forgot Your Password?
            </h2>

            <p className="text-sm text-center text-orange-500/70 mb-6">
              Enter your email and we’ll send you reset instructions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-red-500/70 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="admin@tekmeals.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-orange-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white/90 py-2 rounded-lg font-medium hover:scale-[1.02] transition"
              >
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-lg font-medium text-red-500/75 mb-4">
              Check Your Email
            </h2>
            <p className="text-sm text-orange-500/70 mb-6">
              If an account exists for <strong>{email}</strong>, 
              a password reset link has been sent.
            </p>
          </div>
        )}

        <div className="text-center text-sm mt-6 text-orange-500/80">
          Remember your password?{" "}
          <button
            onClick={() => navigate("/")}
            className="font-medium text-red-500/80 hover:text-red-600 transition"
          >
            Back to Login
          </button>
        </div>

        <p className="text-xs text-center text-orange-400/70 mt-6">
          © 2026 TekMeals
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
