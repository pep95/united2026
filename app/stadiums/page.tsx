import type { Metadata } from "next";
import StadiumCard from "@/components/StadiumCard";
import AdBanner from "@/components/AdBanner";
import stadiums from "@/data/stadiums.json";
import type { Stadium } from "@/lib/types";

export const metadata: Metadata = {
  title: "Stadiums",
  description: "All 16 FIFA World Cup 2026 stadiums across the USA, Canada, and Mexico. Capacities, locations, and venue details.",
};

const usa = (stadiums as Stadium[]).filter((s) => s.country === "USA");
const canada = (stadiums as Stadium[]).filter((s) => s.country === "Canada");
const mexico = (stadiums as Stadium[]).filter((s) => s.country === "Mexico");

export default function StadiumsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Venues & Stadiums</h1>
        <p className="text-gray-500">
          16 world-class venues hosting 104 matches across three countries. Total combined capacity: over 1.1 million seats.
        </p>
      </div>

      <AdBanner slot="5678901234" format="horizontal" className="mb-8" />

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇺🇸 United States <span className="text-sm font-normal text-gray-400">({usa.length} venues)</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {usa.map((s) => <StadiumCard key={s.id} stadium={s} />)}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇨🇦 Canada <span className="text-sm font-normal text-gray-400">({canada.length} venues)</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {canada.map((s) => <StadiumCard key={s.id} stadium={s} />)}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇲🇽 Mexico <span className="text-sm font-normal text-gray-400">({mexico.length} venues)</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mexico.map((s) => <StadiumCard key={s.id} stadium={s} />)}
        </div>
      </section>

      <AdBanner slot="6789012345" format="auto" />
    </div>
  );
}
