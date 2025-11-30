import React, { useEffect, useState } from "react";

function Program() {
  const [programs, setPrograms] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");

  const API_URL = "https://retoolapi.dev/qbnkXy/data"; // replace with your API

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setPrograms(data);
      } catch (error) {
        console.error("Error fetching programs:", error);
      }
    };

    fetchPrograms();
  }, []);

  // Filtered Programs
  const filteredPrograms = programs.filter((program) => {
    const statusMatch =
      statusFilter === "all" || program["Current Status"].toLowerCase().includes(statusFilter);
    const countryMatch =
      countryFilter === "all" || program["Country/Region"].toLowerCase().includes(countryFilter);
    return statusMatch && countryMatch;
  });

  // Get unique countries for the dropdown
  const countries = Array.from(new Set(programs.map((p) => p["Country/Region"])));

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Wildlife Programs</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">
        <select
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Status</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="successful">Successful</option>
        </select>

        <select
          onChange={(e) => setCountryFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Countries</option>
          {countries.map((country, index) => (
            <option key={index} value={country.toLowerCase()}>
              {country}
            </option>
          ))}
        </select>
      </div>

      {/* Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.length > 0 ? (
          filteredPrograms.map((program, index) => (
            <div
              key={`${program.ID}-${index}`}
              className="border rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow bg-white"
            >
              <h2 className="text-xl font-semibold mb-2">{program["Program Name"]}</h2>
              <p>
                <strong>Country/Region:</strong> {program["Country/Region"]}
              </p>
              <p>
                <strong>Government Agency:</strong> {program["Government Agency"]}
              </p>
              <p className="mt-2">
                <strong>Description:</strong> {program["Description"]}
              </p>
              <p className="mt-2">
                <strong>Objectives:</strong> {program["Objectives and Goals"]}
              </p>
              <p>
                <strong>Year Launched:</strong> {program["Year Launched"]}
              </p>
              <p>
                <strong>Status:</strong> {program["Current Status"]}
              </p>
              <p>
                <strong>Funding:</strong> {program["Funding (USD)"]}
              </p>
              <p>
                <strong>Duration:</strong> {program["Duration"]}
              </p>
              <p>
                <strong>Target Species:</strong> {program["Target Species/Ecosystems"]}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">Loading programs...</p>
        )}
      </div>
    </div>
  );
}

export default Program;
