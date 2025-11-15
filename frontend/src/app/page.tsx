"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "./lib/api";
import Link from "next/link";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getMessage = async () => {
      try {
        const res = await apiRequest("", "GET");
         console.log("Home message", res);
        setMessage(res.message);
      } catch (error) {
        console.error("Error fetching backend:", error);
      }
    };

    getMessage();
  }, []);

  return (
    <main className="p-8 text-center">
      <h1 className="text-3xl font-bold">NoobDev Platform</h1>
      <p className="mt-4 text-lg text-gray-600">{message}</p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded">Sign in</Link>
        <Link href="/register" className="bg-green-600 text-white px-4 py-2 rounded">Sign up</Link>
      </div>
    </main>
  );
}
