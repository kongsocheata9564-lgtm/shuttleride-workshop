
import Link from "next/link";
import { BusFront, Menu } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <BusFront size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900">
              SwiftRide
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-gray-500">
              TRAVEL WITH EASE
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-brand-700">
            Home
          </Link>

          <Link
            href="/#routes"
            className="text-sm font-medium text-gray-600 transition hover:text-brand-700"
          >
            Popular Routes
          </Link>

          <Link
            href="/#about"
            className="text-sm font-medium text-gray-600 transition hover:text-brand-700"
          >
            About Us
          </Link>
        </nav>

        {/* Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-brand-50"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Sign up
          </Link>
        </div>

        {/* Mobile menu icon */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-700 hover:bg-brand-50 md:hidden"
        >
          <Menu size={24} />
        </button>

      </div>
    </header>
  );
}
