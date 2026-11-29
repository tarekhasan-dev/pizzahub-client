import { Layers, Clock3, CheckCircle2, XCircle } from "lucide-react";
import StatCard from "./StatCard";

export default function StatsGrid({ counts }) {
  return (
    <div className="my-7 grid grid-cols-2 gap-3.5 md:grid-cols-4">
      <StatCard label="Total items" value={counts.all} hint="All submissions" icon={Layers} accent="total" />
      <StatCard label="Pending" value={counts.pending} hint="Waiting for review" icon={Clock3} accent="pending" />
      <StatCard label="Approved" value={counts.approved} hint="Live on the menu" icon={CheckCircle2} accent="approved" />
      <StatCard label="Rejected" value={counts.rejected} hint="Not published" icon={XCircle} accent="rejected" />
    </div>
  );
}