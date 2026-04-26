import type { Metadata } from "next";
import ScheduleFilter from "@/components/ScheduleFilter";
import AdBanner from "@/components/AdBanner";
import groups from "@/data/groups.json";
import schedule from "@/data/schedule.json";
import type { Group, Match } from "@/lib/types";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Full FIFA World Cup 2026 match schedule. All 104 matches from the group stage through the Final on July 19.",
};

const flagMap: Record<string, string> = {};
(groups as Group[]).forEach((g) => g.teams.forEach((t) => { flagMap[t.code] = t.flag; }));

export default function SchedulePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Match Schedule</h1>
        <p className="text-gray-500">
          All 104 matches of FIFA World Cup 2026. Times shown in Eastern Time (ET). Filter by stage, country, or group.
        </p>
      </div>

      <AdBanner slot="3456789012" format="horizontal" className="mb-8" />

      <ScheduleFilter matches={schedule as Match[]} flagMap={flagMap} />

      <div className="mt-10">
        <AdBanner slot="4567890123" format="auto" />
      </div>

      <p className="mt-6 text-xs text-gray-400 text-center">
        ⚠️ Schedule data is indicative. Always verify official kick-off times at <a href="https://www.fifa.com" target="_blank" rel="noopener noreferrer" className="text-[#002868] hover:underline">FIFA.com</a>.
      </p>
    </div>
  );
}
