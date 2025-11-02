import type { Route } from "./+types/country";

export async function clientLoader({ params }: Route.LoaderArgs) {
  const { countryName } = params;

  const res = await fetch(
    `https://restcountries.com/v3.1/name/${countryName}?fullText=true&fields=name,flags,capital,population,region,subregion,languages,currencies,timezones,continents,maps,area,borders,capitalInfo`
  );
  const data = await res.json();

  return data;
}

export default function country({ loaderData }: Route.ComponentProps) {
  const countryData = loaderData[0];

  const country = {
    name: countryData.name.common || "N/A",
    officialName: countryData.name.official || "N/A",
    capital: countryData.capital?.[0] || "N/A",
    population: countryData.population?.toLocaleString() || "N/A",
    region: countryData.region || "N/A",
    subregion: countryData.subregion || "N/A",
    area: countryData.area?.toLocaleString() || "N/A",
    languages: countryData.languages
      ? Object.values(countryData.languages).join(", ")
      : "N/A",
    currencies: countryData.currencies
      ? Object.values(countryData.currencies)
          .map((curr: any) => `${curr.name} (${curr.symbol})`)
          .join(", ")
      : "N/A",
    timezones: countryData.timezones?.join(", ") || "N/A",
    continents: countryData.continents?.join(", ") || "N/A",
    borders: countryData.borders?.join(", ") || "None",
    flag: countryData.flags?.svg || countryData.flags?.png || "",
    maps: countryData.maps?.googleMaps || "#",
    coatOfArms:
      countryData.coatOfArms?.svg || countryData.coatOfArms?.png || "",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600">
            <img
              src={country.flag}
              alt={`${country.name} flag`}
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="relative h-full flex items-center justify-center">
              <h1 className="text-5xl font-bold text-white text-center drop-shadow-lg">
                {country.name}
              </h1>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Flag & Coat of Arms */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Flag
              </h2>
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
            </div>

            {country.coatOfArms && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  Coat of Arms
                </h2>
                <img
                  src={country.coatOfArms}
                  alt={`${country.name} coat of arms`}
                  className="w-full h-48 object-contain"
                />
              </div>
            )}

            <a
              href={country.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              View on Google Maps →
            </a>
          </div>

          {/* Details Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoItem label="Official Name" value={country.officialName} />
                <InfoItem label="Capital" value={country.capital} />
                <InfoItem label="Region" value={country.region} />
                <InfoItem label="Subregion" value={country.subregion} />
                <InfoItem label="Continents" value={country.continents} />
              </div>
            </div>

            {/* Demographics & Geography */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b-2 border-purple-600 pb-2">
                Demographics & Geography
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoItem label="Population" value={country.population} />
                <InfoItem label="Area" value={`${country.area} km²`} />
              </div>
            </div>

            {/* Cultural Information */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b-2 border-pink-600 pb-2">
                Cultural Information
              </h2>
              <div className="space-y-4">
                <InfoItem label="Languages" value={country.languages} />
                <InfoItem label="Currencies" value={country.currencies} />
                <InfoItem label="Timezones" value={country.timezones} />
              </div>
            </div>

            {/* Borders */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b-2 border-green-600 pb-2">
                Neighboring Countries
              </h2>
              <InfoItem label="Borders" value={country.borders} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for displaying information
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </dt>
      <dd className="text-lg text-gray-800 font-semibold">{value}</dd>
    </div>
  );
}
