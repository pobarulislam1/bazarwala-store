"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiLogOut, FiPackage } from "react-icons/fi";

interface AvatarProps {
  mobile?: boolean;
}

export default function Avatar({ mobile = false }: AvatarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Avatar */}
      <div
        onClick={() => setOpen(!open)}
        className="relative h-10 w-10 cursor-pointer overflow-hidden rounded-full border-2 border-border transition hover:border-[#4FBF8B]"
      >
        <Image
          src="/Images/avatar.png"
          alt="User Avatar"
          fill
          sizes="40px"
          className="object-cover"
        />
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div
          className={`z-50 overflow-hidden rounded-xl border border-border bg-white p-2 shadow-lg ${
            mobile ? "relative mt-3 w-full" : "absolute right-0 top-12 w-48"
          }`}
        >
          {/* My Orders */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-[#4FBF8B]"
          >
            <FiPackage size={18} />
            <span>My Orders</span>
          </Link>

          {/* Logout */}
          <button
            onClick={() => {
              setOpen(false);
              // Add logout functionality here
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-red-500"
          >
            <FiLogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}
