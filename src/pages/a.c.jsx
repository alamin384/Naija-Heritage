import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LogoutButton from "../pages/LogoutButton";

import yorubaData from "../data/yorubaData";
import hausaData from "../data/hausaData";
import igboData from "../data/igboData";

const AdvancedClassPage = () => {
  const navigate = useNavigate();
  const { tribe } = useParams();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  // ✅ Pick correct tribe data with safe fallback
  const tribeData =
    {
      yoruba: yorubaData,
      hausa: hausaData,
      igbo: igboData,
    }[tribe?.toLowerCase()] || { tribe: "Unknown", sections: [] };

  // ✅ Debug logs inside component
  useEffect(() => {
    console.log("Loaded tribe:", tribe);
    console.log("Tribe data:", tribeData);
  }, [tribe, tribeData]);

  // ✅ Listen to storage changes for user login
  useEffect(() => {
    const handleStorageChange = () => {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      setUser(currentUser);
      if (!currentUser) navigate("/login");
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [navigate]);

  // ✅ Redirect if no user
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-700">
          Advanced Class - {tribeData.tribe}
        </h1>
        <LogoutButton />
      </div>

      <p className="text-gray-700 mb-6">
        Welcome, {user.email}! Explore the advanced lessons below.
      </p>

      {tribeData.sections.length === 0 ? (
        <p className="text-red-600">No lessons available for this tribe.</p>
      ) : (
        tribeData.sections.map((section, i) => (
          <div key={i} className="mb-8">
            <h2 className="text-2xl font-semibold text-green-600 mb-3">
              {section.title}
            </h2>
            <ul className="space-y-2">
              {section.items.map((item, j) => {
                // ✅ Grab first non-English field dynamically
                const nativeWord =
                  Object.entries(item).find(([k]) => k !== "en")?.[1] || "";

                return (
                  <li
                    key={j}
                    className="flex justify-between bg-gray-100 p-3 rounded-lg shadow-sm"
                  >
                    <span className="font-bold">{nativeWord}</span>
                    <span className="text-gray-700">{item.en}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default AdvancedClassPage;
