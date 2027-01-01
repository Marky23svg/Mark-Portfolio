import React, { useState } from "react";
import f1wheel from "../assets/f1wheel.png";

export default function SteeringWheel() {
  const [activeButtons, setActiveButtons] = useState({});
  const [speed, setSpeed] = useState(294);
  const [gear, setGear] = useState(7);
  const [drs, setDrs] = useState(false);
  const [rotations, setRotations] = useState([0, 0, 0]);

  const toggleButton = (name) => {
    setActiveButtons((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const rotateKnob = (index) => {
    setRotations((prev) =>
      prev.map((value, i) => (i === index ? (value + 45) % 360 : value))
    );
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="relative w-full max-w-[1100px] select-none">
        {/* Your F1 Steering Wheel Image */}
        <img
          src={f1wheel}
          alt="Formula One Steering Wheel"
          className="w-full h-auto block pointer-events-none"
          draggable="false"
        />

        {/* Interactive SVG Overlay aligned to the image */}
        <svg
          viewBox="0 0 1000 1000"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Interactive Formula One steering wheel"
        >
          <defs>
            <linearGradient id="screenFinish" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10201d" />
              <stop offset="50%" stopColor="#07110f" />
              <stop offset="100%" stopColor="#020504" />
            </linearGradient>

            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Live LCD Screen covering the white screen area of the image */}
          <g>
            <rect
              x="334"
              y="303"
              width="332"
              height="208"
              rx="4"
              fill="url(#screenFinish)"
              stroke="#1a1d20"
              strokeWidth="4"
            />
            {/* Screen subtle reflection */}
            <path
              d="M 338 307 L 662 307 L 662 330 L 338 330 Z"
              fill="#ffffff"
              opacity="0.04"
            />

            {/* Screen Data */}
            <g fontFamily="Arial, sans-serif">
              <text x="352" y="330" fill="#9aa4a6" fontSize="12">
                LAP
              </text>
              <text x="600" y="330" fill="#9aa4a6" fontSize="12">
                SPEED
              </text>

              <path
                d="M 348 345 H 652 M 348 415 H 652 M 495 345 V 495"
                stroke="#6e7774"
                strokeWidth="1.5"
                opacity="0.65"
              />

              {/* Gear */}
              <text
                x="422"
                y="405"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="64"
                fontWeight="bold"
              >
                {gear}
              </text>

              {/* Speed */}
              <text
                x="575"
                y="400"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="40"
                fontWeight="bold"
              >
                {speed}
              </text>
              <text
                x="575"
                y="426"
                textAnchor="middle"
                fill="#d4d8d8"
                fontSize="14"
              >
                km/h
              </text>

              {/* DRS status */}
              <text
                x="360"
                y="375"
                fill={drs ? "#48d66a" : "#e8e8e8"}
                fontSize="14"
                fontWeight="bold"
              >
                {drs ? "DRS ON" : "DRS OFF"}
              </text>

              {/* RPM */}
              <text x="360" y="462" fill="#c6cccc" fontSize="12">
                RPM
              </text>
              <text x="360" y="482" fill="#ffffff" fontSize="14">
                12,450
              </text>
            </g>
          </g>

          {/* Top LED Strip Overlay (glows when DRS or high speed active) */}
          <g filter="url(#glow)">
            {Array.from({ length: 12 }).map((_, i) => (
              <circle
                key={i}
                cx={363 + i * 19}
                cy="282"
                r="6"
                fill={
                  i < 4
                    ? "#48d66a"
                    : i < 8
                      ? "#e52c39"
                      : "#249cd0"
                }
                opacity={drs || speed > 280 ? 1 : 0.35}
              />
            ))}
          </g>

          {/* Left Top Buttons */}
          {/* DRS */}
          <g
            onClick={() => {
              toggleButton("DRS");
              setDrs((v) => !v);
            }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="155" cy="288" r="34" fill="transparent" />
            {activeButtons.DRS && (
              <circle
                cx="155"
                cy="288"
                r="32"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* +10 */}
          <g
            onClick={() => {
              toggleButton("+10");
              setSpeed((s) => Math.min(s + 10, 360));
            }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="222" cy="300" r="32" fill="transparent" />
            {activeButtons["+10"] && (
              <circle
                cx="222"
                cy="300"
                r="30"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* N (Neutral) */}
          <g
            onClick={() => setGear(0)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="270" cy="332" r="28" fill="transparent" />
            {gear === 0 && (
              <circle
                cx="270"
                cy="332"
                r="26"
                fill="none"
                stroke="#48d66a"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* Right Top Buttons */}
          {/* OT */}
          <g
            onClick={() => toggleButton("OT")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="845" cy="288" r="34" fill="transparent" />
            {activeButtons.OT && (
              <circle
                cx="845"
                cy="288"
                r="32"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* +1 */}
          <g
            onClick={() => setGear((g) => Math.min(g + 1, 8))}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="783" cy="300" r="32" fill="transparent" />
          </g>

          {/* PL */}
          <g
            onClick={() => toggleButton("PL")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="735" cy="332" r="28" fill="transparent" />
            {activeButtons.PL && (
              <circle
                cx="735"
                cy="332"
                r="26"
                fill="none"
                stroke="#e8c72e"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* Left Mid Controls */}
          {/* Entry Rotary Dial */}
          <g
            onClick={() => rotateKnob(0)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="118" cy="350" r="34" fill="transparent" />
          </g>

          {/* DR */}
          <g
            onClick={() => toggleButton("DR")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="285" cy="482" r="28" fill="transparent" />
            {activeButtons.DR && (
              <circle
                cx="285"
                cy="482"
                r="26"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* MID Toggle */}
          <g
            onClick={() => toggleButton("MID")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <rect
              x="218"
              y="480"
              width="34"
              height="65"
              rx="8"
              fill="transparent"
            />
          </g>

          {/* X Button */}
          <g
            onClick={() => setGear(0)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="276" cy="550" r="28" fill="transparent" />
          </g>

          {/* BB- */}
          <g
            onClick={() => toggleButton("BB-")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="268" cy="618" r="32" fill="transparent" />
            {activeButtons["BB-"] && (
              <circle
                cx="268"
                cy="618"
                r="30"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* Right Mid Controls */}
          {/* BBAL Dial */}
          <g
            onClick={() => rotateKnob(1)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <rect
              x="692"
              y="390"
              width="60"
              height="45"
              rx="8"
              fill="transparent"
            />
          </g>

          {/* MIX Button */}
          <g
            onClick={() => toggleButton("MIX")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="718" cy="482" r="28" fill="transparent" />
          </g>

          {/* Clock / Green Button */}
          <g
            onClick={() => toggleButton("CLK")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="730" cy="550" r="28" fill="transparent" />
            {activeButtons.CLK && (
              <circle
                cx="730"
                cy="550"
                r="26"
                fill="none"
                stroke="#48d66a"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* BB+ */}
          <g
            onClick={() => toggleButton("BB+")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="742" cy="618" r="32" fill="transparent" />
            {activeButtons["BB+"] && (
              <circle
                cx="742"
                cy="618"
                r="30"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                filter="url(#glow)"
              />
            )}
          </g>

          {/* Bottom Central Rotary Knobs */}
          {/* Yellow Knob */}
          <g
            onClick={() => rotateKnob(0)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="365" cy="620" r="55" fill="transparent" />
            {rotations[0] > 0 && (
              <circle
                cx="365"
                cy="620"
                r="50"
                fill="none"
                stroke="#e8c72e"
                strokeWidth="3"
                strokeDasharray="10 6"
                transform={`rotate(${rotations[0]} 365 620)`}
              />
            )}
          </g>

          {/* Purple Knob */}
          <g
            onClick={() => rotateKnob(1)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="500" cy="618" r="55" fill="transparent" />
            {rotations[1] > 0 && (
              <circle
                cx="500"
                cy="618"
                r="50"
                fill="none"
                stroke="#a855f7"
                strokeWidth="3"
                strokeDasharray="10 6"
                transform={`rotate(${rotations[1]} 500 618)`}
              />
            )}
          </g>

          {/* Cyan Knob */}
          <g
            onClick={() => rotateKnob(2)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex="0"
          >
            <circle cx="632" cy="620" r="55" fill="transparent" />
            {rotations[2] > 0 && (
              <circle
                cx="632"
                cy="620"
                r="50"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="3"
                strokeDasharray="10 6"
                transform={`rotate(${rotations[2]} 632 620)`}
              />
            )}
          </g>
        </svg>
      </div>

      {/* Optional external interaction controls */}
      <div className="hidden">
        <button onClick={() => setGear((g) => Math.min(g + 1, 8))}>
          Gear up
        </button>
        <button onClick={() => setGear((g) => Math.max(g - 1, 0))}>
          Gear down
        </button>
        <button onClick={() => setSpeed((s) => Math.min(s + 10, 360))}>
          Increase speed
        </button>
      </div>
    </div>
  );
}