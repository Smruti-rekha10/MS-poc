

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function Layout() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);

  const dropdownRef = useRef();

  // 🌅 Greeting Logic
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good Morning", emoji: "🌅" };
    if (hour < 18) return { text: "Good Afternoon", emoji: "☀️" };
    return { text: "Good Evening", emoji: "🌙" };
  };

  const greeting = getGreeting();

  // 📌 Tabs

//     const tabs = [
//     { name: "Dashboard", path: "/dashboard", icon: "🏠" },
//     { name: "Scenario", path: "/scenario", icon: "📊" },
//     { name: "Future", path: "/future", icon: "📈" },
//     { name: "Current", path: "/current", icon: "👥" },
//   ]; 
   const tabs = [
    { name: "Scenario-Calculator", path: "/scenario", icon: "📊" },
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Future-HC", path: "/future", icon: "📈" },
    { name: "Current", path: "/current", icon: "👥" },
  ];

  // 🔒 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // 👇 Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 👇 Hide greeting on user interaction
  useEffect(() => {
    const handleInteraction = () => setShowGreeting(false);

    window.addEventListener("click", handleInteraction);
    window.addEventListener("scroll", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  // 👇 Auto-hide after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGreeting(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      {/* 🔝 HEADER */}
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <span className="text-xl">🌍</span>
          <h1 className="text-lg font-semibold text-gray-800">
            People & Scenario Calculator
          </h1>
        </div>

        {/* Avatar */}
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={() => setOpen(!open)}
            className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold cursor-pointer"
          >
            {user?.username?.charAt(0).toUpperCase()}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md py-2">
              <div className="px-4 py-2 text-sm text-gray-700 border-b">
                {user?.username}
              </div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* 👋 GREETING */}
      <div
        className={`px-6 py-4 transition-all duration-500 ${
          showGreeting ? "opacity-100" : "opacity-0 h-0 overflow-hidden"
        }`}
      >
        <h2 className="text-xl font-semibold text-gray-800">
          {greeting.text}, {user?.username}! {greeting.emoji}
        </h2>
        <p className="text-gray-500 text-sm">
          Welcome back 👋
        </p>
      </div>

      {/* 🧠 PAGE CONTENT */}
      <main className="flex-1 px-6 pb-20">
        <Outlet />
      </main>

      {/* 🔻 FOOTER */}
      <footer className="fixed bottom-0 left-0 w-full bg-white border-t shadow-sm">
        <div className="max-w-5xl mx-auto grid grid-cols-4 text-sm">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;

            return (
              <button
                key={tab.name}
                onClick={() => navigate(tab.path)}
                className={`py-3 flex flex-col items-center justify-center relative transition
                  ${
                    isActive
                      ? "text-slate-900 font-semibold"
                      : "text-gray-500 hover:text-slate-800"
                  }`}
              >
                {isActive && (
                  <div className="absolute top-0 h-1 w-10 bg-slate-900 rounded-full"></div>
                )}

                <span className="text-lg">{tab.icon}</span>
                <span className="text-xs mt-1">{tab.name}</span>
              </button>
            );
          })}
        </div>
      </footer>
    </div>
  );
}