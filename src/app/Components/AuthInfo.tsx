"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React from "react";

const AuthInfo = () => {
  const { data: Session } = authClient.useSession();
  const user = Session?.user;
  // console.log(user);

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div className="flex gap-3">
      {user ? (
        <div className="flex gap-3 items-center">
          <h1>{`Welcome ${user.name}`}</h1>
          <button
            onClick={handleSignOut}
            className="btn bg-red-700 text-white rounded-1xl"
          >
            সাইন আউট
          </button>
        </div>
      ) : (
        <div className="navbar-end flex gap-3">
          <Link href="../SignIn" className="btn">
            সাইন ইন
          </Link>
          <Link href="../SignUp">
            <button className="btn w-26 bg-red-700 text-white rounded-1xl">
              সাইন আপ
            </button>
          </Link>

          {/* <a><button className="btn bg-red-700 text-white rounded-1xl">সাইন আপ</button></a> */}
        </div>
      )}
    </div>
  );
};

export default AuthInfo;
