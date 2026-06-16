import Link from "next/link";
import { temples } from "@/lib/temples";

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50">
      <div className="bg-red-700 text-white py-8 px-4 text-center shadow-lg">
        <h1 className="text-3xl font-bold">🛕 Madurai Temples</h1>
        <p className="text-red-200 mt-2 text-sm">Top 4 Sacred Temples of Madurai</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {temples.map((temple, index) => (
          <Link href={`/temple/${temple.slug}`} key={temple.slug}>
            <div className="bg-white rounded-2xl shadow hover:shadow-lg transition border-l-4 border-red-500 p-5 cursor-pointer hover:bg-red-50">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-red-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-base font-semibold text-gray-800">{temple.name}</h2>
                  <p className="text-xs text-gray-500 mt-1">{temple.description}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}