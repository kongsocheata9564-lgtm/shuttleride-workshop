
import Link from "next/link";
import {
  BusFront,
  Mail,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 lg:px-8">

        {/* Company information */}
        <div>
          <Link href="/" className="mb-4 flex items-center gap-2">
            <BusFront size={28} />
            <span className="text-2xl font-bold">SwiftRide</span>
          </Link>

          <p className="max-w-sm text-sm leading-7 text-green-100/80">
            Making your journey easier, more comfortable, and more convenient.
            Book your shuttle bus tickets with SwiftRide.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-5 font-semibold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-green-100/80">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/#routes" className="hover:text-white">Popular Routes</Link>
            <Link href="/login" className="hover:text-white">Log in</Link>
            <Link href="/register" className="hover:text-white">Create Account</Link>
          </div>
        </div>

        {/* Contact information */}
        <div>
          <h3 className="mb-5 font-semibold">Contact Us</h3>

          <div className="flex flex-col gap-4 text-sm text-green-100/80">
            <p className="flex items-center gap-3">
              <Mail size={17} />
              support@swiftride.com
            </p>

            <p className="flex items-center gap-3">
              <Phone size={17} />
              +41 00 000 0000
            </p>

            <p className="flex items-center gap-3">
              <MapPin size={17} />
              Switzerland
            </p>

            <p className="flex items-center gap-3">
              <Globe size={17} />
              Follow SwiftRide online
            </p>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-green-100/70">
        © 2026 SwiftRide. All rights reserved.
      </div>
    </footer>
  );
}
