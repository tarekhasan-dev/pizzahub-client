import { PackageOpen } from "lucide-react";

export default function EmptyState({ filter }) {
  return (
    <div className="col-span-full flex flex-col items-center rounded-[22px] border border-dashed border-[#d8d3c6] bg-white px-5 py-14 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#f0ece3] text-[#9a978c]">
        <PackageOpen size={28} />
      </div>
      <h3 className="text-base font-bold">
        No {filter === "all" ? "" : `${filter} `}menu items
      </h3>
      <p className="mt-1 text-sm text-[#6b6b63]">
        Nothing matches right now. Try a different filter or search.
      </p>
    </div>
  );
}