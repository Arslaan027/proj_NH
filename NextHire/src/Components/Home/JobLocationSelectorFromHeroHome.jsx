import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { getJobLocations } from "../../Services/apis"; // adjust path if needed

const JobLocationSelectorFromHeroHome = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Location");
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef(null);

  // ✅ Static UK locations to include
  const staticLocations = [
    "Dunstable",
    "Leighton Buzzard",
    "Milton Keynes",
    "Hemel Hempstead",
    "St Albans",
    "Watford",
    "Stevenage",
    "Hitchin",
    "Bedford",
    "Aylesbury",
    "Harlow",
    "Letchworth",
    "Biggleswade",
    "Flitwick",
    "Harpenden",
  ];

  // Fetch locations from API
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await getJobLocations();
        let apiLocations = [];

        if (res?.success && Array.isArray(res.data)) {
          apiLocations = res.data;
        }

        // ✅ Merge static + API locations (no duplicates)
        const combined = Array.from(
          new Set([...apiLocations, ...staticLocations])
        ).sort((a, b) => a.localeCompare(b));

        setLocations(combined);
      } catch (error) {
        console.error("Error fetching locations:", error);
        setLocations(staticLocations.sort((a, b) => a.localeCompare(b)));
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-3 py-2 border border-gray-300 hover:border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
      >
        {selected}
        <ChevronDown
          className={`ml-2 h-4 w-4 text-gray-400 transform transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 animate-fadeIn max-h-40 overflow-y-auto">
          {loading ? (
            <div className="px-3 py-2 text-sm text-gray-500">Loading...</div>
          ) : locations.length > 0 ? (
            locations.map((loc) => (
              <div
                key={loc}
                onClick={() => {
                  setSelected(loc);
                  setOpen(false);
                }}
                className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                {loc}
              </div>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-gray-500">
              No locations found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default JobLocationSelectorFromHeroHome;
