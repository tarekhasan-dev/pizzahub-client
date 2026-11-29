const STYLES = {
  pending: { box: "bg-[#fdf0c9] text-[#b7791f]", dot: "bg-[#e0a82e]" },
  approved: { box: "bg-[#dcf3e3] text-[#1f7a3d]", dot: "bg-[#1f7a3d]" },
  rejected: { box: "bg-[#fbdcdc] text-[#c8201e]", dot: "bg-[#c8201e]" },
};

export default function StatusBadge({ status }) {
  const s = STYLES[status] || STYLES.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${s.box}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}