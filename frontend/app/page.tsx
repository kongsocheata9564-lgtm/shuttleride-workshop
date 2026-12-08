
import Link from "next/link";
import {
  ArrowRight,
  BusFront,
  CalendarDays,
  Clock3,
  MapPin,
  ShieldCheck,
  Ticket,
  Users,
} from "lucide-react";

import SiteHeader from "@/src/components/common/SiteHeader";
import SiteFooter from "@/src/components/common/SiteFooter";

const popularRoutes = [
  {
    from: "Zurich",
    to: "Geneva",
    duration: "3h 00m",
    price: "CHF 35",
  },
  {
    from: "Bern",
    to: "Lucerne",
    duration: "1h 15m",
    price: "CHF 20",
  },
  {
    from: "Basel",
    to: "Zurich",
    duration: "1h 10m",
    price: "CHF 18",
  },
];

const benefits = [
  {
    icon: Ticket,
    title: "Easy Booking",
    description: "Book your shuttle tickets online in just a few simple steps.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Booking",
    description: "Enjoy a convenient booking experience with reliable service.",
  },
  {
    icon: Clock3,
    title: "Save Your Time",
    description: "Find your trips and check schedules without visiting a station.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-brand-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
                <BusFront size={17} />
                Your Journey Starts Here
              </span>

              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
                Travel smarter.
                <span className="block text-brand-600">
                  Travel with SwiftRide.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
                Discover convenient shuttle bus trips, choose your seats,
                and book your next journey with ease.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/trips"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
                >
                  Explore Trips
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/login"
                  className="rounded-xl border border-brand-200 bg-white px-6 py-3.5 font-semibold text-brand-800 transition hover:bg-brand-50"
                >
                  Sign In
                </Link>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative flex min-h-[320px] items-center justify-center rounded-3xl bg-gradient-to-br from-brand-200 via-brand-100 to-white p-8 sm:min-h-[400px]">

              <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-white/60" />

              <div className="relative w-full max-w-md rounded-3xl border border-white bg-white p-8 shadow-xl">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Your next journey</p>
                    <h2 className="mt-1 text-xl font-bold text-brand-900">
                      Travel comfortably
                    </h2>
                  </div>

                  <div className="rounded-xl bg-brand-50 p-3 text-brand-600">
                    <BusFront size={28} />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="rounded-full bg-brand-100 p-3 text-brand-700">
                      <MapPin size={21} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Departure</p>
                      <p className="font-bold text-gray-800">Zurich, Switzerland</p>
                    </div>
                  </div>

                  <div className="ml-6 h-8 border-l-2 border-dashed border-brand-300" />

                  <div className="flex items-center gap-4">
                    <div className="rounded-full bg-brand-100 p-3 text-brand-700">
                      <MapPin size={21} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Destination</p>
                      <p className="font-bold text-gray-800">Geneva, Switzerland</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-sm text-gray-500">Your journey awaits</span>
                  <span className="font-bold text-brand-700">SwiftRide</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Booking introduction */}
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Simple and convenient
            </span>

            <h2 className="mt-3 text-3xl font-bold text-brand-900">
              Why Choose SwiftRide?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Everything you need to plan your shuttle bus journey in one place.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-gray-100 bg-white p-7 transition hover:border-brand-200 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-brand-50 p-4 text-brand-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-lg font-bold text-brand-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Popular Routes */}
        <section id="routes" className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
                  Discover destinations
                </span>

                <h2 className="mt-3 text-3xl font-bold text-brand-900">
                  Popular Routes
                </h2>

                <p className="mt-3 text-gray-500">
                  Explore some example shuttle routes.
                </p>
              </div>

              <Link
                href="/trips"
                className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900"
              >
                Explore all trips
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {popularRoutes.map((route) => (
                <div
                  key={`${route.from}-${route.to}`}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                      Popular route
                    </span>

                    <BusFront className="text-brand-500" size={23} />
                  </div>

                  <div className="my-7 flex items-center gap-3">
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">From</p>
                      <p className="mt-1 text-lg font-bold text-gray-800">
                        {route.from}
                      </p>
                    </div>

                    <ArrowRight className="text-brand-500" size={20} />

                    <div className="flex-1">
                      <p className="text-xs text-gray-400">To</p>
                      <p className="mt-1 text-lg font-bold text-gray-800">
                        {route.to}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock3 size={14} />
                        Duration
                      </p>
                      <p className="mt-1 font-semibold text-gray-700">
                        {route.duration}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500">Example fare</p>
                      <p className="mt-1 text-lg font-bold text-brand-700">
                        {route.price}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-gray-400">
              Demonstration data only. Actual routes, schedules and prices
              will come from the backend API.
            </p>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="rounded-3xl bg-brand-900 px-7 py-12 text-center text-white sm:px-12">
            <Users className="mx-auto mb-5 text-brand-300" size={35} />

            <h2 className="text-3xl font-bold">
              Ready for your next journey?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-green-100/80">
              Start exploring shuttle bus journeys and enjoy a simpler
              booking experience with SwiftRide.
            </p>

            <Link
              href="/trips"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-brand-800 transition hover:bg-brand-50"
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
