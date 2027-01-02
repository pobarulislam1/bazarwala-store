"use client";
import Link from "next/link";
import { FaSearch } from "react-icons/fa";
import { FiPackage } from "react-icons/fi";
import { IoCafeOutline, IoCarOutline, IoCartOutline } from "react-icons/io5";
import { RxAvatar } from "react-icons/rx";
import Avatar from "./Avatar";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="relative z-40 flex items-center justify-between border-b border-border bg-white px-6 py-4 transition-all md:px-16 lg:px-24 xl-px-32">
        {/* logo  */}

        <Link className="flex items-center gap-2" href="">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <FiPackage size={22} />
          </div>
          {/* <span className="text-4xl text-[#4FBF8B] font-bold">B</span> */}

          <span className="text-xl font-bold text-text">
            Bazar <span className="text-[#4FBF8B]">Wala</span>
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
          <div className="flex items-center gap-2">
            <button className="cursor-pointer rounded-full bg-[#4FBF8B] px-6 py-2 text-sm text-white transition hover:bg-[#4FBF8B]">
              Login
            </button>
          </div>
          <Avatar />
        </div>

        {/* Mobile Menu Button  */}

        <button
          onClick={() => setOpen((prev) => !prev)}
          type="button"
          className="sm:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-cyan-900"></span>
            <span className="ml-2 h-0.5 w-4 rounded-full bg-cyan-900"></span>
            <span className="ml-1 h-0.5 w-4.5 rounded-full bg-cyan-900"></span>
          </span>
        </button>

        {/* Mobile menu  */}
        <div
          className={`absolute left-0 top-full z-50 w-full flex-col items-start gap-4 border-b border-border bg-white px-5 py-5 text-sm shadow-md sm:hidden ${open ? "flex" : "hidden"}`}
        >
          <Link href="/" className="transition hover:text-[#4FBF8B]">
            Home
          </Link>
          <Link href="/products" className="transition hover:text-[#4FBF8B]">
            Product
          </Link>
          <Link href="/contact" className="transition hover:text-[#4FBF8B]">
            Contact
          </Link>

          {/* mobile cart  */}
          <button
            onClick={() => {
              setOpen(false);
            }}
            className="flex w-full cursor-ponter items-center gap-3 text-left transition hover:text-[#4FBF8B]"
          >
            <div className="relative">
              <IoCartOutline size={22} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#4FBF8B] text[9px] text-white"></span>
            </div>
          </button>
          <button>Cart</button>
          {/* Mobile Search  */}

          <div className="flex w-full max-w-xs items-center gap-2 rounded-full border border-border bg-white px-3 transition focus-within:border-[#4FBF8B]">
            <input
              type="text"
              placeholder="Search Products..."
              className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted"
            />

            <button
              type="button"
              aria-label="Search products"
              className="cursor-pointer text-muted transition hover:text-[#4FBF8B]"
            >
              <FaSearch size={15} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="cursor-pointer rounded-full bg-[#4FBF8B] px-6 py-2 text-sm text-white transition hover:bg-[#4FBF8B]">
              Login
            </button>
            <Avatar mobile />
          </div>
        </div>
      </nav>
    </>
  );
}
