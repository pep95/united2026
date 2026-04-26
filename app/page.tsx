import type { Metadata } from "next";
import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";
import AdBanner from "@/components/AdBanner";
import MatchCard from "@/components/MatchCard";
import GroupTable from "@/components/GroupTable";
import groups from "@/data/groups.json";
import schedule from "@/data/schedule.json";
import type { Group, Match } from "@/lib/types";

export const metadata: Metadata = {
  title: "United 2026 — FIFA World Cup 2026 Guide",
  description:
    "Everything you need for FIFA World Cup 2026: groups, full schedule (104 matches), all 16 stadiums, and travel guides for the host cities across USA, Canada & Mexico.",
};

const flagMap: Record<string, string> = {};
(groups as Group[]).forEach((g) => g.teams.forEach((t) => { flagMap[t.code] = t.flag; }));

const upcomingMatches = (schedule as Match[]).slice(0, 6);

const stats = [
  { label: "Teams", value: "48" },
  { label: "Matches", value: "104" },
  { label: "Stadiums", value: "16" },
  { label: "Host Nations", value: "3" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#002868] via-[#003ab0] to-[#001a4d] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#F59E0B] font-semibold uppercase tracking-widest text-sm mb-4">
            June 11 — July 19, 2026
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            FIFA World Cup 2026™
          </h1>
          <p className="text-blue-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            The greatest show on Earth comes to North America. 48 teams. 104 matches. 3 countries. 1 champion.
          </p>
          <CountdownTimer />
          <p className="mt-6 text-blue-300 text-sm">Until the opening match · Estadio Azteca, Mexico City</p>
        </div>
      </section>

      {/* AdSense banner */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <AdBanner slot="1234567890" format="horizontal" className="text-center" />
      </div>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
              <p className="text-4xl font-extrabold text-[#002868]">{value}</p>
              <p className="text-gray-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick nav cards */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore the Tournament</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: "/groups", icon: "🏆", title: "Groups", desc: "All 12 groups, 48 teams" },
            { href: "/schedule", icon: "📅", title: "Schedule", desc: "104 matches, full calendar" },
            { href: "/stadiums", icon: "🏟️", title: "Stadiums", desc: "16 venues across 3 countries" },
            { href: "/cities", icon: "🌎", title: "Cities", desc: "Travel guides for host cities" },
          ].map(({ href, icon, title, desc }) => (
            <Link
              key={href}
              href={href}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-[#002868]/30 transition-all group"
            >
              <span className="text-3xl mb-3 block">{icon}</span>
              <p className="font-bold text-gray-900 group-hover:text-[#002868] transition-colors">{title}</p>
              <p className="text-xs text-gray-500 mt-1">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Opening matches preview */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Opening Matches</h2>
          <Link href="/schedule" className="text-sm text-[#002868] font-medium hover:underline">
            View all 104 matches →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingMatches.map((match) => (
            <MatchCard key={match.id} match={match} flagMap={flagMap} />
          ))}
        </div>
      </section>

      {/* Groups preview */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Groups at a Glance</h2>
          <Link href="/groups" className="text-sm text-[#002868] font-medium hover:underline">
            View all 12 groups →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(groups as Group[]).slice(0, 4).map((group) => (
            <GroupTable key={group.id} group={group} />
          ))}
        </div>
      </section>

      {/* AdSense bottom */}
      <div className="max-w-7xl mx-auto px-4 pb-10">
        <AdBanner slot="0987654321" format="auto" />
      </div>
    </>
  );
}
