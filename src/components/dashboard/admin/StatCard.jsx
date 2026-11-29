const TONES = {
  total: { border: "border-l-[#1a1a1a]", icon: "bg-[#1a1a1a] text-white" },
  pending: { border: "border-l-[#e0a82e]", icon: "bg-[#fdf0c9] text-[#b7791f]" },
  approved: { border: "border-l-[#1f7a3d]", icon: "bg-[#dcf3e3] text-[#1f7a3d]" },
  rejected: { border: "border-l-[#c8201e]", icon: "bg-[#fbdcdc] text-[#c8201e]" },
};

export default function StatCard({ label, value, hint, icon: Icon, accent = "total" }) {
  const tone = TONES[accent];
  return (
    <div
      className={`flex items-center justify-between rounded-2xl border border-[#e6e2d8] border-l-[5px] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tone.border}`}
    >
      <div>
        <span className="text-xs font-semibold text-[#6b6b63]">{label}</span>
        <b className="font-display mt-1 block text-4xl font-normal leading-none">{value}</b>
        <span className="mt-2 block text-[11px] text-[#9a978c]">{hint}</span>
      </div>
      {Icon && (
        <div className={`grid h-11 w-11 place-items-center rounded-full ${tone.icon}`}>
          <Icon size={20} />
        </div>
      )}
    </div>
  );
}