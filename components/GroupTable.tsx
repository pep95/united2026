import Image from "next/image";
import type { Group } from "@/lib/types";

export default function GroupTable({ group }: { group: Group }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-[#002868] text-white px-4 py-2 flex items-center gap-2">
        <span className="font-bold text-lg">Group {group.id}</span>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {group.teams.map((team) => (
            <tr key={team.code} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 flex items-center gap-3">
                <Image
                  src={`https://flagcdn.com/w40/${team.flag}.png`}
                  alt={team.name}
                  width={28}
                  height={20}
                  className="rounded-sm object-cover shrink-0"
                  unoptimized
                />
                <span className="font-medium text-gray-800">{team.name}</span>
              </td>
              <td className="px-4 py-3 text-right">
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-mono">
                  {team.code}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
