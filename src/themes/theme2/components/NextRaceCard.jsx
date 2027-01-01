
import circuit from "../assets/Making_F1_track_layout_7eb3dfa5.png";
import { SiRedbull, SiF1 } from "react-icons/si";

export default function NextRaceCard({ className = "" }) {
  return (
    <aside
      aria-label="Next race"
      className={`relative w-[136px] min-h-[220px] sm:w-[152px] sm:min-h-[240px] md:w-[164px] md:min-h-[255px] ${className}`}
    >
      {/* Custom Lando-style card outline */}
      <svg
        viewBox="0 0 164 255"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
  d="
    M 13 24
    H 66
    C 81 24, 79 3, 97 3
    H 151
    Q 163 3, 163 15
    V 240
    Q 163 252, 151 252
    H 13
    Q 1 252, 1 240
    V 36
    Q 1 24, 13 24
    Z
  "
  fill=""
  fillOpacity="0.97"
  stroke="#C4143B"
  strokeWidth="1"
  strokeOpacity="0.4"
/>
      </svg>

      {/* Card content */}
      <div className="relative z-10 flex h-full min-h-[220px] flex-col px-3 py-3 sm:min-h-[240px] sm:px-3.5 sm:py-3.5 md:min-h-[255px]">

        {/* Heading */}
        <div className="flex items-center justify-between gap-3">
          <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-black/55 sm:text-[9px] -m-2">
            Next Race
          </p>
          <SiF1 className="h-7 w-7 -m-3 -mr-1 text-red-600" />
        </div>

        {/* Circuit */}
        <div className="flex flex-1 items-center justify-center px-1 py-4">
          <img
            src={circuit}
            alt="Marikina GP circuit layout"
            className="h-auto w-full max-w-[112px] object-contain select-none sm:max-w-[124px]"
            style={{
  filter: "brightness(0) saturate(100%) invert(17%) sepia(91%) saturate(4200%) hue-rotate(337deg) brightness(85%) contrast(105%)"
}}
            draggable="false"
          />
        </div>

        {/* Race information */}
        <div className="mt-auto border-t border-black/15 pt-3 text-center">
          <p className="text-[11px] font-extrabold uppercase leading-none tracking-[0.08em] text-black/85 sm:text-[12px]">
            Marikina GP
          </p>

          <p className="mt-2 text-[7px] font-semibold uppercase tracking-[0.16em] text-black/45 sm:text-[8px]">
            
          </p>
        </div>
      </div>
    </aside>
  );
}
