import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [backendName, setBackendName] = useState("");

  const fetchBackend = () => {
    fetch("/api/whoami")
    .then((res) => res.json())
    .then((data) => {
      console.log("Connected to backend:", data.service);
      setBackendName(data.service);
    })
    .catch((err) => {
      console.error("Failed to fetch backend info:", err);
      setBackendName("unknown");
    });
  };

  useEffect(() => {
    fetchBackend();
  }, []);

  return (
    <div>
    <nav className="flex justify-between items-center mb-6">
    <NavLink to="/">
    <img
    alt="MongoDB logo"
    className="h-10 inline"
    src="https://raw.githubusercontent.com/mongodb-developer/mern-stack-example/603144e25ba5549159d1962601337652a7bfa253/mern/client/src/assets/mongodb.svg"
    />
    </NavLink>

    <div className="flex items-center space-x-4">
    <span className="text-sm text-gray-500">
    Backend: {backendName || "loading..."}
    </span>

    <button
    onClick={fetchBackend}
    className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium border border-input bg-background hover:bg-slate-100 h-8 rounded-md px-2 transition-colors"
    >
    Refresh
    </button>

    <NavLink
    className="inline-flex items-center justify-center whitespace-nowrap text-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-slate-100 h-9 rounded-md px-3"
    to="/create"
    >
    Create Employee
    </NavLink>
    </div>
    </nav>
    </div>
  );
}
