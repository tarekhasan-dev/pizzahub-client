import MenuItemCard from "./MenuItemCard";
import MenuItemSkeleton from "./MenuItemSkeleton";
import EmptyState from "./EmptyState";

export default function MenuItemGrid({ items, loading, filter, busyId, onStatus, onDelete }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {loading ? (
        <>
          <MenuItemSkeleton />
          <MenuItemSkeleton />
        </>
      ) : items.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            busy={busyId === item.id}
            onApprove={() => onStatus(item, "approved")}
            onReject={() => onStatus(item, "rejected")}
            onDelete={() => onDelete(item)}
          />
        ))
      )}
    </div>
  );
}