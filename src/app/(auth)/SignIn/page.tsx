"use client";
import { authClient } from "@/lib/auth-client";
import { addToast } from "@heroui/toast";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const SignInPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());

    try {
      const { error } = await authClient.signIn.email({
        email: user.email as string,
        password: user.password as string,
        callbackURL: "/",
      });

      if (error) {
        addToast({
          title: "লগইন ব্যর্থ হয়েছে",
          description: error.message || "ইমেইল বা পাসওয়ার্ড সঠিক নয়।",
          color: "danger",
        });
      } else {
        addToast({
          title: "সফলভাবে লগইন হয়েছে!",
          description: "হোম পেজে নিয়ে যাওয়া হচ্ছে...",
          color: "success",
        });
        router.push("/");
        router.refresh();
      }
    } catch {
      addToast({
        title: "ত্রুটি ঘটেছে",
        description: "সার্ভারের সাথে সংযোগ করা যায়নি।",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const signInGoogle = async () => {
    const { error } = await authClient.signIn.social({ provider: "google" });
    if (error) {
      addToast({
        title: "Google সাইন ইন ব্যর্থ হয়েছে",
        description: error.message || "আবার চেষ্টা করুন।",
        color: "danger",
      });
    }
  };

  const signInGitHub = async () => {
    const { error } = await authClient.signIn.social({ provider: "github" });
    if (error) {
      addToast({
        title: "GitHub সাইন ইন ব্যর্থ হয়েছে",
        description: error.message || "আবার চেষ্টা করুন।",
        color: "danger",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1">স্বাগতম!</h1>
        <p className="text-center text-gray-500 text-sm mb-6">আপনার অ্যাকাউন্টে লগইন করুন</p>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ইমেইল</label>
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">পাসওয়ার্ড</label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="input input-bordered w-full"
            />
            <a href="#" className="text-xs text-red-600 hover:underline mt-1 inline-block">
              পাসওয়ার্ড ভুলে গেছেন?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn bg-red-700 text-white w-full hover:bg-red-800 border-none disabled:opacity-60"
          >
            {loading ? "লগইন হচ্ছে..." : "লগইন করুন"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs">অথবা</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Social logins */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={signInGoogle}
            className="btn btn-outline w-full flex items-center gap-2"
          >
            {/* Google icon */}
            <svg className="w-4 h-4" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.9 2.5 30.3 0 24 0 14.7 0 6.8 5.4 2.9 13.3l7.8 6.1C12.5 13.2 17.8 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"/>
              <path fill="#FBBC05" d="M10.7 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.1.8-4.6L2.5 13.3A23.9 23.9 0 0 0 0 24c0 3.8.9 7.4 2.5 10.6l8.2-6z"/>
              <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.2 0-11.5-4.2-13.4-9.9l-8 6.2C6.8 42.6 14.8 48 24 48z"/>
            </svg>
            Google দিয়ে সাইন ইন
          </button>

          <button
            type="button"
            onClick={signInGitHub}
            className="btn btn-outline w-full flex items-center gap-2"
          >
            {/* GitHub icon */}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.17c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.28-1.23 3.28-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0z"/>
            </svg>
            GitHub দিয়ে সাইন ইন
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
