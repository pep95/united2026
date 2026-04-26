"use client";

import { useState, useMemo } from "react";
import MatchCard from "./MatchCard";
import type { Match } from "@/lib/types";

const STAGES = ["All", "Group Stage", "Round of 32", "Round of 16", "Quarter-final", "Semi-final", "Final"];
const COUNTRIES = ["All", "USA", "Canada", "Mexico"];

export default function ScheduleFilter({
  matches,
  flagMap,
}: {
  matches: Match[];
  flagMap: Record<string, string>;
}) {
  const [stage, setStage] = useState("All");
  const [country, setCountry] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");

  const groups = useMemo(
    () => ["All", ...Array.from(new Set(matches.filter((m) => m.group).map((m) => m.group as string))).sort()],
    [matches]
  );

  const filtered = useMemo(() => {
    return matches.filter((m) => {
      if (stage !== "All" && m.stage !== stage) return false;
      if (country !== "All" && m.country !== country) return false;
      if (groupFilter !== "All" && m.group !== groupFilter) return false;
      return true;
    });
  }, [matches, stage, country, groupFilter]);

  const btnCls = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
      active ? "bg-[#002868] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
    }`;

  return (
    <div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 space-y-4">
        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Stage</p>
          <div className="flex flex-wrap gap-2">
            {STAGES.map((s) => (
              <button key={s} onClick={() => { setStage(s); setGroupFilter("All"); }} className={btnCls(stage === s)}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Host Country</p>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <button key={c} onClick={() => setCountry(c)} className={btnCls(country === c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {(stage === "All" || stage === "Group Stage") && (
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Group</p>
            <div className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <button key={g} onClick={() => setGroupFilter(g)} className={btnCls(groupFilter === g)}>
                  {g === "All" ? "All Groups" : `Group ${g}`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500 mb-4">{filtered.length} match{filtered.length !== 1 ? "es" : ""} found</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((match) => (
          <MatchCard key={match.id} match={match} flagMap={flagMap} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">⚽</p>
          <p>No matches found for the selected filters.</p>
        </div>
      )}
    </div>
  );
}
