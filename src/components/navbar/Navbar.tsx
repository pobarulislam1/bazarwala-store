import Link from "next/link";
import React from "react";
import { FaSearch } from "react-icons/fa";
import { FiPackage } from "react-icons/fi";
import { IoCafeOutline } from "react-icons/io5";
import { RxAvatar } from "react-icons/rx";

export default function Navbar() {
  return (
    <>
      <nav className="relative z-40 flex items-center justify-between border-b border-border bg-white px-6 py-4 transition-all md:px-16 lg:px-24 xl-px-32">
        {/* logo  */}

        <Link className="flex items-center gap-2" href="">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <FiPackage size={22} />
          </div>
          <span className="text-xl font-bold text-text">
            BazarWala <span className="text-[#4FBF8B]">Store</span>
          </span>
        </Link>

        {/* Desktop menu  */}
        <div className="hidden items-center gap-8 sm:flex">
          <Link href="/" className="transition hover:text-[#4FBF8B]">
            Home
          </Link>
          <Link href="/products" className="transition hover:text-[#4FBF8B]">
            Product
          </Link>
          <Link href="/contact" className="transition hover:text-[#4FBF8B]">
            Contact
          </Link>

          {/* search input  */}
          <div className="hidden items-center gap-2 rounded-full border border-border px-3 lg:flex">
            <input
              type="text"
              placeholder="Search Products"
              className="w-full bg-transparent py-1.5 text-sm outline-none placeholder:text-muted"
            />
            <FaSearch className="text-muted" size={14} />
          </div>
          {/* cart  */}
          <button type="button" className="relative cursor-pointer">
            <IoCafeOutline className="text-muted transition hover:text-[#4FBF8B] size={24}" />
            <span className="absolute -right-3 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#4FBF8B] text-[10px] text-white">
              5
            </span>
          </button>

          {/* avatar / login  */}
          <div className="flext items-center">
            <button className="cursor-pointer rounded-full bg-[#4FBF8B] px-6 py-2 test-sm test-white transition hover:bg-[#4FBF8B]-hover">
              <RxAvatar/>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
