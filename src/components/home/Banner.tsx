import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* desktop background  */}
      <Image
        src="/images/main-banner-bg.webp"
        alt="Groceries Banner"
        width={2000}
        height={700}
        className="hidden h-auto w-full md:block"
      />

      <div>
        {/* mobile background  */}
        <Image
          src="/images/main-banner-bg-sm.webp"
          alt="Groceries Banner"
          height={1200}
          width={1000}
          className="md:hidden h-auto w-full block"
        />
      </div>

      {/* Banner content  */}
      <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center w-full px-5 sm:px-8 md:px-14 lg:px-20 pb-26 md:pb-0">
        <h1 className="max-w-70  font-bold leading-tight text-text sm:max-w-md text-3xl md:max-w-lg md:text-5xl lg:text-6xl text-center md:text-left">
          Fresh Groceries <br /> Delivered to Your Home
        </h1>
        <Link
          href="products"
          className="mt-4 cursor-pointer rounded-md bg-[#4FBF8B] font-semibold text-white transition hover:bg-[#4FBF8B] sm:mt-6 px-7 py-3 text-sm"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
