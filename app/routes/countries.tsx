import { Link } from "react-router";
import type { Route } from "./+types/countries";
import { useCallback, useState } from "react";

export async function clientLoader() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags"
  );
  const data = await res.json();

  return data;
}

export default function Countries({ loaderData }: Route.ComponentProps) {
  const [search, setSearch] = useState<string>("");

  const filteredCountries = useCallback(() => {
    return loaderData.filter((country: any) => {
      const matchesSearch =
        !search ||
        country.name.common.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    });
  }, [loaderData, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Countries</h2>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCountries().map((country: any, index: number) => (
            <li
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200"
            >
              <Link
                to={`/countries/${country.name.common}`}
                className="block p-6 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={country.flags.png}
                    alt={`${country.name.common} flag`}
                    className="w-12 h-8 object-cover rounded shadow-sm"
                  />
                  <h3 className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                    {country.name.common}
                  </h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
