export default function EditorialHeader({ index, label, meta = "MARK JUSTIN CANUEL", dark = false, accentClass = "text-[#C4143B]" }) {
  return (
    <div
        className={`flex items-center justify-between border-b pt-24 pb-3 md:pt-20 ${
        dark ? "border-white/20 text-white/60" : "border-black/15 text-black/50"
      }`}
    >
      <span className={`font-geist text-[10px] font-bold uppercase tracking-[0.22em] ${accentClass}`}>
        {index} / {label}
      </span>
      <span className={`hidden font-geist text-[10px] font-semibold uppercase tracking-[0.18em] sm:block ${accentClass}`}>
        {meta}
      </span>
    </div>
  );
}
