import type { Metadata } from "next";
import CityCard from "@/components/CityCard";
import AdBanner from "@/components/AdBanner";
import cities from "@/data/cities.json";
import type { City } from "@/lib/types";

export const metadata: Metadata = {
  title: "Host Cities",
  description: "Travel guide to all 16 FIFA World Cup 2026 host cities across USA, Canada, and Mexico. Airports, neighborhoods, and local tips.",
};

const usa = (cities as City[]).filter((c) => c.country === "USA");
const canada = (cities as City[]).filter((c) => c.country === "Canada");
const mexico = (cities as City[]).filter((c) => c.country === "Mexico");

export default function CitiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Host Cities</h1>
        <p className="text-gray-500">
          Travel guides for all 16 World Cup 2026 host cities. From New York to Mexico City, plan your trip with local tips, airports, and stadium info.
        </p>
      </div>

      <AdBanner slot="7890123456" format="horizontal" className="mb-8" />

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇺🇸 United States <span className="text-sm font-normal text-gray-400">({usa.length} cities)</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {usa.map((c) => <CityCard key={c.id} city={c} />)}
        </div>
      </section>

      <AdBanner slot="8901234567" format="horizontal" className="my-8" />

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇨🇦 Canada <span className="text-sm font-normal text-gray-400">({canada.length} cities)</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {canada.map((c) => <CityCard key={c.id} city={c} />)}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">🇲🇽 Mexico <span className="text-sm font-normal text-gray-400">({mexico.length} cities)</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mexico.map((c) => <CityCard key={c.id} city={c} />)}
        </div>
      </section>

      <AdBanner slot="9012345678" format="auto" />
    </div>
  );
}
