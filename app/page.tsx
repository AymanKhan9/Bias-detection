"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    // If user is logged in, redirect to landing page
    if (status === "authenticated") {
      router.push("/landing");
    }
  }, [status, router]);

  const handleSignUp = () => {
    router.push("/signup");
  };

  const handleLogin = () => {
    router.push("/login");
  };

  // Show loading while checking session
  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  // Only show this page if user is NOT authenticated
  return (
    <>
      {/* Header buttons */}
      <div className="flex items-center justify-end p-6 space-x-4 absolute top-0 right-0">
        <button
          onClick={handleSignUp}
          className="px-5 py-2 rounded-lg border border-gray-800 text-gray-800 font-medium hover:bg-gray-800 hover:text-white transition-colors duration-300"
        >
          Sign Up
        </button>
        <button
          onClick={handleLogin}
          className="px-5 py-2 rounded-lg bg-gray-800 text-white font-medium hover:bg-gray-700 transition-colors duration-300"
        >
          Login
        </button>
      </div>

      {/* Centered content */}
      <div className="flex flex-col items-center justify-center h-screen text-center space-y-4">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
          BiasLLM
        </h1>
        <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
          Advanced AI to detect and mitigate bias
        </p>
      </div>
    </>
  );
}