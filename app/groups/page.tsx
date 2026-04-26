import type { Metadata } from "next";
import GroupTable from "@/components/GroupTable";
import AdBanner from "@/components/AdBanner";
import groups from "@/data/groups.json";
import type { Group } from "@/lib/types";

export const metadata: Metadata = {
  title: "Groups",
  description: "FIFA World Cup 2026 group stage draw. All 12 groups (A–L) with the 48 qualified teams.",
};

export default function GroupsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Group Stage Draw</h1>
        <p className="text-gray-500">
          48 teams divided into 12 groups of 4. The top 2 from each group, plus the 8 best third-place teams, advance to the Round of 32.
        </p>
      </div>

      <AdBanner slot="2345678901" format="horizontal" className="mb-8" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {(groups as Group[]).map((group) => (
          <GroupTable key={group.id} group={group} />
        ))}
      </div>

      <div className="mt-10 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h2 className="font-bold text-[#002868] mb-2">How qualification works</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>✅ <strong>Top 2</strong> from each group advance automatically (24 teams)</li>
          <li>✅ <strong>Best 8</strong> third-place teams also advance (8 teams)</li>
          <li>📊 Total: <strong>32 teams</strong> in the Round of 32</li>
          <li>🔁 New in 2026: 48-team format with a <strong>Round of 32</strong> before the Round of 16</li>
        </ul>
      </div>

      <p className="mt-6 text-xs text-gray-400 text-center">
        ⚠️ Group data is indicative. Always verify the official draw at <a href="https://www.fifa.com" target="_blank" rel="noopener noreferrer" className="text-[#002868] hover:underline">FIFA.com</a>.
      </p>
    </div>
  );
}
