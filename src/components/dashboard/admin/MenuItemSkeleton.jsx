export default function MenuItemSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-[20px] border border-[#e6e2d8] bg-white">
      <div className="h-[170px] bg-[#ece8de]" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-2/3 rounded bg-[#ece8de]" />
        <div className="h-3 w-full rounded bg-[#ece8de]" />
        <div className="h-3 w-5/6 rounded bg-[#ece8de]" />
        <div className="h-9 w-1/2 rounded bg-[#ece8de]" />
      </div>
    </div>
  );
}