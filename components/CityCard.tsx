import Image from "next/image";
import Link from "next/link";
import type { City } from "@/lib/types";

export default function CityCard({ city }: { city: City }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="bg-gradient-to-r from-[#002868] to-[#003ab0] px-5 py-4 flex items-center gap-3">
        <Image
          src={`https://flagcdn.com/w40/${city.flag}.png`}
          alt={city.country}
          width={32}
          height={22}
          className="rounded-sm"
          unoptimized
        />
        <div>
          <h3 className="font-bold text-white text-base leading-tight">{city.name}</h3>
          <p className="text-blue-200 text-xs">{city.country} · {city.timezone}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{city.intro}</p>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Venue</p>
          <Link href={`/stadiums`} className="text-sm text-[#002868] font-medium hover:underline">
            🏟️ {city.stadium}
          </Link>
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Top Highlights</p>
          <div className="flex flex-wrap gap-1">
            {city.highlights.slice(0, 4).map((h) => (
              <span key={h} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{h}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Travel Tips</p>
          <ul className="space-y-1">
            {city.tips.map((tip) => (
              <li key={tip} className="text-xs text-gray-600 flex gap-1.5">
                <span className="text-green-500 shrink-0">✓</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Airports</p>
          <p className="text-xs text-gray-600">{city.airports.join(" · ")}</p>
        </div>
      </div>
    </div>
  );
}
