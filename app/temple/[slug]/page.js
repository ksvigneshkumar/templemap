import { temples } from "@/lib/temples";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function TemplePage({ params }) {
  const { slug } = await params;
  const temple = temples.find((t) => t.slug === slug);

  if (!temple) return notFound();

  return (
    <main className="min-h-screen bg-orange-50">
      <div className="bg-red-700 text-white py-6 px-4 text-center shadow-md">
        <h1 className="text-2xl font-bold">🛕 {temple.name}</h1>
        <p className="text-red-200 mt-1 text-sm">Madurai, Tamil Nadu</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-5">
        <Link href="/" className="text-red-600 text-sm font-medium hover:underline">
          ← Back to all temples
        </Link>
      </div>

      <div className="max-w-3xl mx-auto mt-4 px-4">
        <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-red-600">
          <p className="text-gray-600">{temple.description}</p>
          <a
            href={temple.wiki}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition"
          >
            Learn More on Wikipedia
          </a>
        </div>
      </div>

      <div className="max-w-3xl mx-auto mt-6 px-4 pb-10">
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <h2 className="text-lg font-semibold text-gray-700 px-5 pt-4 pb-2">
            📍 Temple Location
          </h2>
          <iframe
            title={temple.name}
            src={temple.mapSrc}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </main>
  );
}