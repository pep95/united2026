import type { Stadium } from "@/lib/types";

const countryFlag: Record<string, string> = {
  USA: "🇺🇸",
  Canada: "🇨🇦",
  Mexico: "🇲🇽",
};

export default function StadiumCard({ stadium }: { stadium: Stadium }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stadium.name + " " + stadium.city)}`;

  return (
    <div className={`bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow ${stadium.isFinalVenue ? "border-[#F59E0B] ring-2 ring-[#F59E0B]/30" : "border-gray-100"}`}>
      {stadium.isFinalVenue && (
        <div className="bg-[#F59E0B] text-[#002868] text-xs font-bold px-4 py-1 text-center tracking-wide uppercase">
          ⭐ World Cup Final Venue
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900 text-base leading-tight">{stadium.name}</h3>
          <span className="text-lg shrink-0">{countryFlag[stadium.country]}</span>
        </div>
        <p className="text-sm text-gray-500 mb-3">{stadium.city}{stadium.state && stadium.state !== stadium.city ? `, ${stadium.state}` : ""} · {stadium.country}</p>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{stadium.description}</p>
        <div className="grid grid-cols-3 gap-2 text-center mb-4">
          <div className="bg-gray-50 rounded-lg p-2">
            <p className="text-xs text-gray-400">Capacity</p>
            <p className="text-sm font-bold text-gray-800">{stadium.capacity.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <p className="text-xs text-gray-400">Matches</p>
            <p className="text-sm font-bold text-gray-800">{stadium.matches}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <p className="text-xs text-gray-400">Surface</p>
            <p className="text-sm font-bold text-gray-800 truncate">{stadium.surface === "Natural grass" ? "Grass" : "Turf"}</p>
          </div>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center text-sm bg-[#002868] text-white rounded-lg py-2 hover:bg-[#003090] transition-colors"
        >
          📍 View on Google Maps
        </a>
      </div>
    </div>
  );
}
