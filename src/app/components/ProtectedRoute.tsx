"use client";

import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode, useState } from "react";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { token, isInitialized } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Only redirect if we've finished initialization and there's no token
    if (mounted && isInitialized && !token) {
      router.replace("/login");
    }
  }, [mounted, isInitialized, token, router]);

  if (!mounted) {
    return null;
  }

  // Show loading while checking auth state
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  // After initialization, if no token, show redirecting message
  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Redirecting to login...</p>
      </div>
    );
  }

  return <>{children}</>;
}
