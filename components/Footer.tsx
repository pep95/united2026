import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <p className="text-white font-bold mb-3">⚽ United 2026</p>
            <p className="text-sm">Your guide to FIFA World Cup 2026. USA · Canada · Mexico.</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Tournament</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/groups" className="hover:text-white transition-colors">Groups</Link></li>
              <li><Link href="/schedule" className="hover:text-white transition-colors">Schedule</Link></li>
              <li><Link href="/stadiums" className="hover:text-white transition-colors">Stadiums</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Travel</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cities" className="hover:text-white transition-colors">Host Cities</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Key Dates</p>
            <ul className="space-y-2 text-sm">
              <li>Opener: June 11, 2026</li>
              <li>Final: July 19, 2026</li>
              <li>Venue: MetLife Stadium</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} united2026.net — Fan resource. Not affiliated with FIFA.</p>
          <p>Schedule and group data are indicative. Always verify with <a href="https://www.fifa.com" target="_blank" rel="noopener noreferrer" className="text-[#F59E0B] hover:underline">FIFA.com</a>.</p>
        </div>
      </div>
    </footer>
  );
}
