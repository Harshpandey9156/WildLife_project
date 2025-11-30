import React, { useEffect, useState } from "react";

function Wildlife() {
  const [animals, setAnimals] = useState([]);
  const [filter, setFilter] = useState("all");

  const apiUrls = [
    "https://retoolapi.dev/equghs/data",
    "https://retoolapi.dev/995Ak8/data",
    "https://retoolapi.dev/mhp0Z0/data"
  ];

  useEffect(() => {
    // Fetch data from all APIs
    const fetchAllData = async () => {
      try {
        const responses = await Promise.all(apiUrls.map(url => fetch(url)));
        const data = await Promise.all(responses.map(res => res.json()));
        const combined = data.flat(); // Merge arrays
        setAnimals(combined);
      } catch (err) {
        console.error("Error fetching animal data:", err);
      }
    };

    fetchAllData();
  }, []);

  // Filter animals based on selected option
  const filteredAnimals = filter === "all"
    ? animals
    : animals.filter(a => a.Status?.toLowerCase() === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Wildlife Conservation</h1>

      {/* Dropdown filter */}
      <div className="mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-lg p-2"
        >
          <option value="all">All</option>
          <option value="endangered">Endangered</option>
          <option value="vulnerable">Vulnerable</option>
          <option value="threatened">Threatened</option>
        </select>
      </div>

      {/* Animal cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnimals.map((animal, index) => (
          <div
            key={animal.ID || index} // Use unique ID if available
            className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold text-green-700 mb-2">
              {animal.Name || animal["Program Name"] || "Unknown"}
            </h2>
            <p className="text-gray-700 mb-2">
              <strong>Status:</strong> {animal.Status || "Unknown"}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Region:</strong> {animal.Region || animal["Country/Region"] || "Unknown"}
            </p>
            {animal.Image && (
              <img
                src={animal.Image}
                alt={animal.Name}
                className="w-full h-48 object-cover rounded-lg mt-2"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wildlife;
