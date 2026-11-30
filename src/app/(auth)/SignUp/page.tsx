"use client";

import { authClient } from "@/lib/auth-client";
import { addToast } from "@heroui/toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignUpPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());

    try {
      const { error } = await authClient.signUp.email({
        name: user.name as string,
        email: user.email as string,
        password: user.password as string,
        callbackURL: "/",
      });

      if (error) {
        addToast({
          title: "নিবন্ধন ব্যর্থ হয়েছে",
          description: error.message || "আবার চেষ্টা করুন।",
          color: "danger",
        });
      } else {
        addToast({
          title: "অ্যাকাউন্ট তৈরি হয়েছে!",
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

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1">নতুন অ্যাকাউন্ট</h1>
        <p className="text-center text-gray-500 text-sm mb-6">নিবন্ধন করুন এবং শুরু করুন</p>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">নাম</label>
            <input
              type="text"
              name="name"
              required
              placeholder="আপনার নাম"
              className="input input-bordered w-full"
            />
          </div>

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
            className="btn bg-red-700 text-white w-full hover:bg-red-800 border-none mt-1 disabled:opacity-60"
          >
            {loading ? "নিবন্ধন হচ্ছে..." : "নিবন্ধন করুন"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
          <Link href="/SignIn" className="text-red-600 font-medium hover:underline">
            সাইন ইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;