import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4FBF8B] text-white">
                <span className="text-lg font-bold">B</span>
              </div>

              <span className="text-xl font-bold text-text">
                Bazar<span className="text-[#4FBF8B]">Wala</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Fresh groceries and everyday essentials delivered straight to your
              doorstep. Shop easily and enjoy fresh products at your
              convenience.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition hover:border-[#4FBF8B] hover:bg-[#4FBF8B] hover:text-white"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition hover:border-[#4FBF8B] hover:bg-[#4FBF8B] hover:text-white"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="https://wa.me/8801721620738"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition hover:border-[#4FBF8B] hover:bg-[#4FBF8B] hover:text-white"
              >
                <FaWhatsapp size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-text">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["Shop", "/shop"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
                ["My Orders", "/my-orders"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-muted transition hover:text-[#4FBF8B]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-text">
              Customer Service
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["Delivery Information", "/delivery"],
                ["Returns & Refunds", "/returns"],
                ["Privacy Policy", "/privacy-policy"],
                ["Terms & Conditions", "/terms"],
                ["FAQs", "/faq"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-muted transition hover:text-[#4FBF8B]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-text">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="mt-0.5 shrink-0 text-[#4FBF8B]"
                  size={18}
                />
                <p className="text-muted">
                  Thakurgaon Sadar,
                  <br />
                  Thakurgaon, Bangladesh.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-[#4FBF8B]" size={17} />
                <a
                  href="tel:+8801721620738"
                  className="text-muted transition hover:text-[#4FBF8B]"
                >
                  +880 1721-620738
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-[#4FBF8B]" size={17} />
                <a
                  href="mailto:support@bazarwala.com"
                  className="break-all text-muted transition hover:text-[#4FBF8B]"
                >
                  support@bazarwala.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-center text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} BazarWala. All rights reserved.</p>

          <p>
            Fresh groceries, delivered{" "}
            <span className="font-medium text-[#4FBF8B]">with care.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
