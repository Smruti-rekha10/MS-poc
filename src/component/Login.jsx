import { useState } from "react";
import { useNavigate } from "react-router-dom";

const dummyUsers = [
  { username: "Anand Gupta", password: "admin123", role: "admin" },
  { username: "Krishan Jhanwar", password: "admin123", role: "admin" },
  { username: "Khalandar Khan", password: "user123", role: "user" },
  { username: "Shiva kumar", password: "user123", role: "user" },
];

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const user = dummyUsers.find(
      (u) =>
        u.username === formData.username &&
        u.password === formData.password
    );

    if (user) {
      // ✅ store only needed data
      localStorage.setItem(
        "user",
        JSON.stringify({
          username: user.username,
          role: user.role,
        })
      );

      // 🚀 redirect to landing page
      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      {/* Main Container */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid grid-cols-2 overflow-hidden">

        {/* LEFT SIDE */}
        <div className="bg-slate-900 text-white p-12 flex flex-col justify-between">
         {/*  <div>
            <h1 className="text-2xl font-bold mb-8">
              YourCompany
            </h1>

            <h2 className="text-3xl font-semibold leading-snug mb-4">
              Welcome back
            </h2>

            <p className="text-sm text-gray-300">
              Access your dashboard securely using your credentials.
              Role-based access ensures the right experience for every user.
            </p>
          </div>

          <p className="text-xs text-gray-400">
            © 2026 YourCompany. All rights reserved.
          </p>
        </div> */}
 <div>
    {/* 🔷 Microsoft Logo */}
    <div className="flex items-center gap-3 mb-8">
      <div className="grid grid-cols-2 gap-1 w-6 h-6">
        <div className="bg-red-500"></div>
        <div className="bg-green-500"></div>
        <div className="bg-blue-500"></div>
        <div className="bg-yellow-400"></div>
      </div>
      <h1 className="text-xl font-semibold">Microsoft</h1>
    </div>

    <h2 className="text-3xl font-semibold leading-snug mb-4">
    RIS COE Workspace
    </h2>

    <p className="text-sm text-gray-300">
     A centralized Workspace providing executive-level insights, KPIs, & performance trends.Enables data-driven thoughts real-time visibility & strategic analytics.
    </p>
  </div>

  <p className="text-xs text-gray-400">
    © 2026 Microsoft. All rights reserved.
  </p>
</div>
        {/* RIGHT SIDE */}
        <div className="p-12 flex flex-col justify-center">
          
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Sign in to your account
          </h2>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* Username */}
            <div>
              <label className="text-sm text-gray-600">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-600">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800"
              />
            </div>

            {/* ❌ Role removed */}

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition"
            >
              Sign In
            </button>

            {/* Footer */}
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span className="cursor-pointer hover:underline">
                Forgot password?
              </span>
              <span className="cursor-pointer hover:underline">
                Help
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}