
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BusFront,
  Clock3,
  ShieldCheck,
  Ticket,
  Users,
} from "lucide-react";

import SiteHeader from "@/src/components/common/SiteHeader";
import SiteFooter from "@/src/components/common/SiteFooter";

const benefits = [
  {
    title: "Easy Booking",
    description:
      "Book your shuttle tickets online in just a few simple steps.",
    icon: Ticket,
  },
  {
    title: "Secure Booking",
    description:
      "Enjoy a convenient booking experience with reliable service.",
    icon: ShieldCheck,
  },
  {
    title: "Save Your Time",
    description:
      "Find your trips and check schedules without visiting a station.",
    icon: Clock3,
  },
];

const routes = [
  {
    from: "Phnom Penh",
    to: "Siem Reap",
    duration: "5h 30m",
    fare: "$12",
    destination: "Angkor Wat",
    image: "/images/angkor-wat.jpg",
  },
  {
    from: "Sihanoukville",
    to: "Phnom Penh",
    duration: "3h 00m",
    fare: "$10",
    destination: "Cambodian Coast",
    image: "/images/sihanoukville.jpg",
  },
  {
    from: "Phnom Penh",
    to: "Kampot",
    duration: "3h 00m",
    fare: "$9",
    destination: "Kampot",
    image: "/images/kampot.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#eff7f0]">
          <div className="mx-auto grid min-h-[520px] max-w-7xl items-center lg:grid-cols-[43%_57%]">
            {/* Hero Text */}
            <div className="relative z-20 px-6 py-14 sm:px-10 lg:py-16 lg:pl-12 lg:pr-0">
              <span className="inline-flex rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-800">
                Your Journey Starts Here
              </span>

              <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] tracking-tight text-brand-900 sm:text-6xl">
                Travel smarter.
                <br />
                Travel with
                <br />
                <span className="text-brand-600">SwiftRide.</span>
              </h1>

              <p className="mt-5 text-xl font-bold leading-snug text-brand-900">
                Travel comfortably across Cambodia.
              </p>

              <p className="mt-4 max-w-md text-base leading-7 text-gray-600">
                Discover convenient shuttle bus trips, choose your seats,
                and book your next journey with ease.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/trips"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
                >
                  Explore Trips
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/login"
                  className="rounded-xl border border-brand-400 bg-white px-6 py-3.5 text-sm font-bold text-brand-800 transition hover:bg-brand-50"
                >
                  Sign In
                </Link>
              </div>
            </div>

            {/* Large Cambodian Bus Image */}
            <div
              role="img"
              aria-label="SwiftRide coach bus near Angkor Wat in Cambodia"
              className="relative min-h-[300px] bg-cover bg-center sm:min-h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:min-h-full lg:w-[59%]"
              style={{
                backgroundImage:
                  "url('/images/cambodia-swiftride-bus.png')",
              }}
            >
              {/* Blend image into hero background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#eff7f0] via-[#eff7f0]/30 to-transparent" />

              <div className="absolute bottom-6 right-6 rounded-xl border border-white/30 bg-black/40 px-5 py-3 text-white backdrop-blur-sm">
                <p className="text-xs font-medium text-white/80">
                  Discover Cambodia
                </p>
                <p className="mt-1 font-bold">
                  Your next journey awaits
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose SwiftRide */}
        <section className="px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
                Simple and Convenient
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-brand-900 sm:text-4xl">
                Why Choose SwiftRide?
              </h2>

              <p className="mt-3 text-gray-600">
                Everything you need to plan your shuttle bus journey in one
                place.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <article
                    key={benefit.title}
                    className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon size={28} />
                    </span>

                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Popular Cambodian Routes */}
        <section
          id="popular-routes"
          className="bg-[#f7faf7] px-5 py-16 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
                  Discover Destinations
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-brand-900 sm:text-4xl">
                  Popular Routes
                </h2>

                <p className="mt-2 text-gray-600">
                  Explore example shuttle routes across Cambodia.
                </p>
              </div>

              <Link
                href="/trips"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900"
              >
                Explore all trips
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {routes.map((route) => (
                <article
                  key={`${route.from}-${route.to}`}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Real Cambodia Destination Image */}
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={route.image}
                      alt={`${route.destination}, Cambodia`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-5">
                      <p className="text-xs font-bold uppercase tracking-widest text-white/90">
                        {route.destination}
                      </p>

                      <p className="mt-1 text-lg font-extrabold text-white">
                        Cambodia
                      </p>
                    </div>

                    <BusFront
                      size={27}
                      strokeWidth={1.7}
                      className="absolute right-5 top-5 text-white drop-shadow-md"
                    />
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      Popular Route
                    </span>

                    <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                      <span>From</span>
                      <span>To</span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2 text-base font-bold text-gray-900">
                      <span>{route.from}</span>

                      <ArrowRight
                        size={17}
                        className="shrink-0 text-brand-600"
                      />

                      <span>{route.to}</span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                      <span className="flex items-center gap-2 text-gray-500">
                        <Clock3 size={16} />
                        {route.duration}
                      </span>

                      <span className="font-extrabold text-brand-800">
                        {route.fare}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Demonstration data only. Actual routes, schedules and prices
              will come from the backend API.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section
          id="about"
          className="px-5 py-16 lg:px-8"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-brand-100 to-[#e8f2e9] px-6 py-14 text-center sm:px-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-700">
              <Users size={28} />
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-brand-900">
              Ready for your next journey?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-600">
              Start exploring shuttle bus journeys and enjoy a simpler
              booking experience with SwiftRide.
            </p>

            <Link
              href="/trips"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-800"
            >
              Find Your Trip
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
