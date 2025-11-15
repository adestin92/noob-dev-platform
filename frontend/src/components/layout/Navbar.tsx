"use client";

import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <header className="bg-white border-b p-4">
      <nav className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="font-bold">
            NoobDev
          </Link>
          <Link href="/dashboard" className="text-sm text-gray-600">
            Overview
          </Link>
          <Link href="/dashboard/profile" className="text-sm text-gray-600">
            Profile
          </Link>
          <Link href="/dashboard/progress" className="text-sm text-gray-600">
            Progress
          </Link>
          <Link href="/problems" className="text-sm text-gray-600">
            Problems
          </Link>
        </div>

        <div>
          <button
            onClick={() => logout()}
            className="bg-red-600 text-white text-sm px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
}
