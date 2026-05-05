// src/pages/LearnLanguagePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "../components/common/Select";
import Button from "../components/common/button";

const LearnLanguagePage = () => {
  const navigate = useNavigate();

  const states = [
    { value: "abia", label: "Abia" },
    { value: "adamawa", label: "Adamawa" },
    { value: "akwa-ibom", label: "Akwa Ibom" },
    { value: "anambra", label: "Anambra" },
    { value: "bauchi", label: "Bauchi" },
    { value: "bayelsa", label: "Bayelsa" },
    { value: "benue", label: "Benue" },
    { value: "borno", label: "Borno" },
    { value: "cross-river", label: "Cross River" },
    { value: "delta", label: "Delta" },
    { value: "ebonyi", label: "Ebonyi" },
    { value: "edo", label: "Edo" },
    { value: "ekiti", label: "Ekiti" },
    { value: "enugu", label: "Enugu" },
    { value: "gombe", label: "Gombe" },
    { value: "imo", label: "Imo" },
    { value: "jigawa", label: "Jigawa" },
    { value: "kaduna", label: "Kaduna" },
    { value: "kano", label: "Kano" },
    { value: "katsina", label: "Katsina" },
    { value: "kebbi", label: "Kebbi" },
    { value: "kogi", label: "Kogi" },
    { value: "kwara", label: "Kwara" },
    { value: "lagos", label: "Lagos" },
    { value: "nasarawa", label: "Nasarawa" },
    { value: "niger", label: "Niger" },
    { value: "ogun", label: "Ogun" },
    { value: "ondo", label: "Ondo" },
    { value: "osun", label: "Osun" },
    { value: "oyo", label: "Oyo" },
    { value: "plateau", label: "Plateau" },
    { value: "rivers", label: "Rivers" },
    { value: "sokoto", label: "Sokoto" },
    { value: "taraba", label: "Taraba" },
    { value: "yobe", label: "Yobe" },
    { value: "zamfara", label: "Zamfara" },
    { value: "fct", label: "Federal Capital Territory (Abuja)" }
  ];

  const tribes = [
    { value: "igbo", label: "Igbo" },
    { value: "hausa", label: "Hausa" },
    { value: "yoruba", label: "Yoruba" }
  ];

  const levels = [
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" }
  ];

  const [selectedState, setSelectedState] = useState("");
  const [selectedTribe, setSelectedTribe] = useState("");
  const [level, setLevel] = useState("");

  const handleSubmit = () => {
    if (!selectedTribe || !level) {
      alert("Please select a tribe and level to start learning");
      return;
    }

    console.log("Navigating to:", {
      tribe: selectedTribe,
      level,
      state: selectedState
    });

    navigate(`/learn/${selectedTribe}?level=${level}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Learn Your Language
      </h1>
      <p className="mb-6 text-gray-700">
        Select your state, choose your tribe, and pick your level to begin learning.
      </p>

      <Select
        label="Select State"
        options={states}
        value={selectedState}
        onChange={setSelectedState}
        placeholder="Choose your state"
      />

      <Select
        label="Select Tribe"
        options={tribes}
        value={selectedTribe}
        onChange={setSelectedTribe}
        placeholder="Choose your tribe"
      />

      <Select
        label="Select Learning Level"
        options={levels}
        value={level}
        onChange={setLevel}
        placeholder="Choose your level"
      />

      <Button onClick={handleSubmit}>Start Learning</Button>
    </div>
  );
};

export default LearnLanguagePage;
