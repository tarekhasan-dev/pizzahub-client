import { MENU_PAGE_SIZE } from "@/constants/menu";

export default function MenuCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-3.5 flex h-full flex-col rounded-[1.4rem] border border-line bg-white p-3.5"
    >
      {/* ছবি (MenuCard এর h-40 এর সমান) */}
      <div className="h-40 animate-pulse rounded-2xl bg-sage" />

      {/* Location + vendor পিল */}
      <div className="mt-4 flex flex-1 flex-col justify-center gap-2 rounded-xl bg-[#e6e9df] p-2.5">
        <div className="flex items-center gap-2">
          <div className="h-6.5 w-6.5 shrink-0 animate-pulse rounded-lg bg-white" />
          <div className="h-3 w-28 animate-pulse rounded bg-white" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-6.5 w-6.5 shrink-0 animate-pulse rounded-lg bg-white" />
          <div className="h-3 w-24 animate-pulse rounded bg-white" />
        </div>
      </div>

      {/* বাটন */}
      <div className="mt-3 h-11 w-full animate-pulse rounded-full bg-sage" />
    </div>
  );
}

export function MenuGridSkeleton({ count = MENU_PAGE_SIZE }) {
  return (
    <div
      role="status"
      className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <span className="sr-only">Loading menu items</span>
      {Array.from({ length: count }, (_, i) => (
        <MenuCardSkeleton key={i} />
      ))}
    </div>
  );
}