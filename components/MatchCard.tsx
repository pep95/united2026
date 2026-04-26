import Image from "next/image";
import type { Match } from "@/lib/types";

function FlagOrCode({ code, flag, name }: { code: string; flag?: string; name: string }) {
  if (code === "TBD") {
    return <span className="text-gray-400 text-sm font-medium">TBD</span>;
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <Image
        src={`https://flagcdn.com/w40/${flag ?? code.toLowerCase()}.png`}
        alt={name}
        width={36}
        height={26}
        className="rounded-sm object-cover"
        unoptimized
      />
      <span className="text-xs font-mono text-gray-500">{code}</span>
    </div>
  );
}

function stageColor(stage: string) {
  if (stage === "Final") return "bg-[#F59E0B] text-[#002868]";
  if (stage.startsWith("Semi")) return "bg-purple-100 text-purple-700";
  if (stage.startsWith("Quarter")) return "bg-blue-100 text-blue-700";
  if (stage.startsWith("Round")) return "bg-green-100 text-green-700";
  return "bg-gray-100 text-gray-600";
}

export default function MatchCard({ match, flagMap }: { match: Match; flagMap?: Record<string, string> }) {
  const homeFlag = flagMap?.[match.homecode];
  const awayFlag = flagMap?.[match.awaycode];

  const dateObj = new Date(match.date + "T" + match.time);
  const dateStr = dateObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${stageColor(match.stage)}`}>
          {match.group ? `Group ${match.group} · MD${match.matchday}` : match.stage}
        </span>
        <span className="text-xs text-gray-400">{match.venue}</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <FlagOrCode code={match.homecode} flag={homeFlag} name={match.home} />
        <div className="flex flex-col items-center flex-1">
          <span className="text-xs text-gray-500 mb-1">{dateStr}</span>
          <span className="text-lg font-bold text-gray-700">{match.time} ET</span>
          <span className="text-xs text-gray-400 mt-1 truncate max-w-[120px] text-center">{match.city}, {match.country}</span>
        </div>
        <FlagOrCode code={match.awaycode} flag={awayFlag} name={match.away} />
      </div>
    </div>
  );
}
