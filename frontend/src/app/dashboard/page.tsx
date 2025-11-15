"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
    const [loading, setLoading] = useState(false);
    const {logout} = useAuth();

  return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
            <h1 className="text-2xl font-bold">Welcome to your account!</h1>
            <p>This is your account dashboard.</p>
    
            

            <button
              onClick={logout}
              disabled={loading}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
        </div>
        </main>
  );
}
