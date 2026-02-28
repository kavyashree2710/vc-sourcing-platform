import { companies } from "../../data/companies";
import Link from "next/link";

export default function Companies() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
  <h1 className="text-2xl font-bold text-gray-800">
    VC Sourcing Platform
  </h1>

  <div className="flex gap-6">
    <Link href="/companies" className="text-gray-600 hover:text-black">
      Companies
    </Link>

    <Link href="/saved" className="text-gray-600 hover:text-black">
      Saved
    </Link>
  </div>
</header>

      {/* HERO SECTION */}
      <div className="px-12 py-10">
        <h2 className="text-4xl font-bold mb-3 text-gray-900">
          Discover Companies
        </h2>
        <p className="text-gray-600 text-lg">
          Browse startups and explore company profiles with enrichment data.
        </p>
      </div>

      {/* FULL WIDTH GRID */}
      <div className="px-12 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {companies.map((c) => (
            <div
              key={c.id}
              className="bg-white border rounded-xl p-6 hover:shadow-xl transition duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {c.name}
              </h3>

              <p className="text-gray-500 mb-6">
                {c.industry}
              </p>

              <Link
                href={`/companies/${c.id}`}
                className="w-full block text-center bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
              >
                View Profile
              </Link>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}