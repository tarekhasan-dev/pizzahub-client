import { Pizza } from "lucide-react";

export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-line bg-white px-6 py-16 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-sage text-tomato">
        <Pizza size={28} aria-hidden="true" />
      </span>
      <h3 className="font-display mt-5 text-2xl text-ink">{title}</h3>
      {description && (
        <p className="mt-2 max-w-md text-sm text-ink-soft">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}