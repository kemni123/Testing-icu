"use client";

import React, { useState } from "react";

interface ResultProps {
  showResults: boolean;
  scores: { [key: string]: number } | null;
  calculatorFields: string[];
  prediction: number | null;
}

const pastelBar = {
  SAPS: "from-pink-200 via-pink-100 to-white",
  SOFA: "from-blue-200 via-blue-100 to-white",
  Apache: "from-blue-200 via-blue-100 to-white",
};

const maxMap: { [key: string]: number } = {
  SAPS: 163,
  SOFA: 24,
  Apache: 71,
};

const Result: React.FC<ResultProps> = ({
  showResults,
  scores,
  calculatorFields,
  prediction,
}) => {
  const [activeScore, setActiveScore] = useState<string | null>(null);

  if (!showResults || !scores) return null;

  const getScorePercentage = (label: string) => {
    const value = scores[label];
    const max = maxMap[label] || 100;
    return ((value / max) * 100).toFixed(2);
  };

  const getColorClass = (percentage: number) => {
    if (percentage <= 30) return "text-red-600";
    if (percentage <= 70) return "text-yellow-500";
    return "text-green-600";
  };

  return (
    <>
      {/* Score Cards */}
      <div className="bg-gradient-to-r from-indigo-100 via-blue-100 to-blue-100 p-8 rounded-2xl shadow-md mt-8">
        <h3 className="text-2xl font-bold text-blue-700 mb-7 text-center">
          Calculated Scores
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {calculatorFields.map((label, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-sm text-center transform transition-all duration-300 hover:shadow-md hover:scale-105 cursor-pointer"
              onClick={() => setActiveScore(label)}
            >
              <h4 className="text-lg font-semibold text-blue-600 mb-2">
                {label}
              </h4>
              <p className="text-3xl font-bold text-blue-800">
                {scores[label] ?? "N/A"}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                {label === "SOFA" && "Score range: 0–24"}
                {label === "SAPS" && "Score range: 0–163"}
                {label === "Apache" && "Score range: 0–71"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Score Bar (optional and appears above main result) */}
      {activeScore && (
        <div className="mt-10 bg-white p-8 rounded-3xl shadow-xl text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-blue-700 mb-4">
            {activeScore} Survival Estimate
          </h3>
          <div className="w-full max-w-3xl mx-auto">
            <div className="flex justify-between px-1 text-sm text-gray-600 font-semibold mb-2">
              <span>0% (Low)</span>
              <span>50%</span>
              <span>100% (High)</span>
            </div>
            <div
              className={`relative h-6 rounded-full overflow-hidden bg-gradient-to-r ${
                pastelBar[activeScore as keyof typeof pastelBar] || "from-gray-200 to-white"
              } shadow-md`}
            >
              <div
                className="absolute top-0 bottom-0 w-1.5 bg-black rounded-full shadow-md transition-all duration-700 ease-in-out"
                style={{
                  left: `${getScorePercentage(activeScore)}%`,
                  transform: "translateX(-50%)",
                }}
              />
            </div>
            <p className="mt-6 text-lg text-gray-700">Estimated Survival Chance:</p>
            <p
              className={`text-3xl font-extrabold mt-1 ${getColorClass(
                +getScorePercentage(activeScore)
              )}`}
            >
              {getScorePercentage(activeScore)}%
            </p>
          </div>
        </div>
      )}

      {/* Final Combined Prediction Result (Always visible) */}
      {prediction !== null && (
        <div className="mt-14 bg-white p-10 rounded-3xl shadow-xl text-center animate-fade-in">
          <h3 className="text-4xl font-bold text-blue-700 mb-8">
            Mortality Prediction
          </h3>

          <div className="w-full max-w-3xl mx-auto">
            <div className="flex justify-between px-1 text-sm text-gray-600 font-semibold mb-2">
              <span>0% (Low Survival)</span>
              <span>50%</span>
              <span>100% (High Survival)</span>
            </div>

            <div className="relative h-6 rounded-full overflow-hidden bg-gradient-to-r from-red-500 via-yellow-300 to-green-500 shadow-lg">
              <div
                className="absolute top-0 bottom-0 w-1.5 bg-black rounded-full shadow-md transition-all duration-700 ease-in-out"
                style={{
                  left: `${100 - prediction}%`,
                  transform: "translateX(-50%)",
                }}
              />
            </div>

            <p className="mt-6 text-lg text-gray-700">Estimated Survival Chance:</p>
            <p
              className={`text-3xl font-extrabold mt-1 ${getColorClass(
                +(100 - prediction).toFixed(2)
              )}`}
            >
              {(100 - prediction).toFixed(2)}%
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Result;

