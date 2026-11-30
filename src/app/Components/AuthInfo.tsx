"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React from "react";

const AuthInfo = () => {
  const { data: Session } = authClient.useSession();
  const user = Session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div className="flex items-center gap-2">
      {user ? (
        <div className="flex items-center gap-2">
          {/* Hide name on very small screens */}
          <span className="hidden sm:block text-sm truncate max-w-[120px]">
            স্বাগতম, <strong>{user.name}</strong>
          </span>
          <button
            onClick={handleSignOut}
            className="btn btn-sm bg-red-700 text-white border-none hover:bg-red-800"
          >
            সাইন আউট
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link href="/SignIn" className="btn btn-sm btn-ghost">
            সাইন ইন
          </Link>
          <Link href="/SignUp">
            <button className="btn btn-sm bg-red-700 text-white border-none hover:bg-red-800">
              সাইন আপ
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AuthInfo;
