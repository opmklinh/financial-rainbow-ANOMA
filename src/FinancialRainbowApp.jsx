import React, { useState } from "react";

const INTENTS = [
  { key: "risk", label: "High Risk", emoji: "🔴", color: "#EF4444" },
  { key: "safe", label: "Safe / Yield", emoji: "🟢", color: "#22C55E" },
  { key: "privacy", label: "Privacy", emoji: "🟣", color: "#A855F7" },
  { key: "governance", label: "Governance", emoji: "🟡", color: "#EAB308" },
  { key: "crosschain", label: "Cross-chain", emoji: "🔵", color: "#3B82F6" },
];

// Suggestions when certain intents are combined
const SUGGESTIONS = [
  {
    combo: ["risk", "privacy"],
    label: "Anonymous NFT Trading",
    emoji: "💎",
    color: "hotpink",
  },
  {
    combo: ["safe", "crosschain"],
    label: "Cross-chain Yield Farming",
    emoji: "🌊",
    color: "teal",
  },
  {
    combo: ["governance", "privacy"],
    label: "Private DAO Voting",
    emoji: "🗳️",
    color: "violet",
  },
];

// Mix multiple intent colors
function mixColors(weights) {
  let total = 0, r = 0, g = 0, b = 0;

  INTENTS.forEach((it) => {
    const w = weights[it.key] || 0;
    if (w > 0) {
      const rgb = hexToRgb(it.color);
      r += rgb.r * w;
      g += rgb.g * w;
      b += rgb.b * w;
      total += w;
    }
  });

  if (total === 0) return "#111827"; // gray when nothing is selected
  return rgbToHex(r / total, g / total, b / total);
}

function hexToRgb(hex) {
  const n = hex.replace("#", "");
  const bigint = parseInt(n, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function rgbToHex(r, g, b) {
  const to = (x) => x.toString(16).padStart(2, "0");
  return `#${to(Math.round(r))}${to(Math.round(g))}${to(Math.round(b))}`;
}

export default function FinancialRainbowApp() {
  const [weights, setWeights] = useState({
    risk: 0,
    safe: 0,
    privacy: 0,
    governance: 0,
    crosschain: 0,
  });

  const mixedColor = mixColors(weights);

  // Risk score = % of red compared to all
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  const riskScore =
    totalWeight > 0 ? Math.round((weights.risk / totalWeight) * 100) : 0;

  // Find matching suggestions
  const activeCombos = SUGGESTIONS.filter((s) =>
    s.combo.every((c) => weights[c] > 0.3) // at least 30% each
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">🌈 Financial Rainbow Mixer</h1>
      <p className="mb-6">Adjust the sliders to blend your financial intents.</p>

      {/* Sliders */}
      <div className="space-y-4">
        {INTENTS.map((it) => (
          <div key={it.key} className="flex items-center gap-4">
            <span className="w-40">
              {it.emoji} {it.label}
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={weights[it.key]}
              onChange={(e) =>
                setWeights({ ...weights, [it.key]: parseFloat(e.target.value) })
              }
              className="flex-1"
            />
            <span className="w-12 text-right">
              {Math.round(weights[it.key] * 100)}%
            </span>
          </div>
        ))}
      </div>

      {/* Mixed color preview */}
      <div className="mt-6">
        <div
          className="w-40 h-40 rounded-lg shadow-lg border"
          style={{ background: mixedColor }}
        />
        <p className="mt-2">🎨 Current mix color: <b>{mixedColor}</b></p>
      </div>

      {/* Risk Score */}
      <div className="mt-6">
        <p className="text-lg">
          ⚠️ Risk Score:{" "}
          <span
            className={`font-bold ${
              riskScore > 60
                ? "text-red-400"
                : riskScore > 30
                ? "text-yellow-300"
                : "text-green-400"
            }`}
          >
            {riskScore}%
          </span>
        </p>
      </div>

      {/* Intent Suggestions */}
      {activeCombos.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">✨ Suggested Intents:</h2>
          <div className="space-y-2">
            {activeCombos.map((s, i) => (
              <div
                key={i}
                className="p-3 rounded-lg shadow border"
                style={{ borderColor: s.color }}
              >
                {s.emoji} <b>{s.label}</b> ({s.combo.join(" + ")})
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
