
"use client";

import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import Pagination from "@/components/shared/Pagination";
import MenuPizzaCard from "@/components/menu/MenuPizzaCard";
import MenuFilters from "@/components/menu/MenuFilters";
import { MenuGridSkeleton } from "@/components/menu/MenuCardSkeleton";
import { fetchMenuItems } from "@/lib/menuApi";
import { CartContext } from "@/context/CartContext";

const PAGE_SIZE = 8;

export default function MenuBrowser({ locations = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const resultsRef = useRef(null);

  const cart = useContext(CartContext);

  const [resetKey, setResetKey] = useState(0);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState({
    key: null,
    items: [],
    failed: false,
  });

  const queryKey = searchParams.toString();
  const requestKey = String(retry);

  const values = {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    location: searchParams.get("location") ?? "",
    sort: searchParams.get("sort") ?? "",
  };

  const currentPage = Math.max(
    1,
    Number.parseInt(searchParams.get("page"), 10) || 1
  );

  useEffect(() => {
    let cancelled = false;

    async function loadAllMenuItems() {
      try {
        const firstPage = await fetchMenuItems({
          page: 1,
          limit: 100,
        });

        const totalPages = Math.max(1, firstPage.totalPages || 1);

        const remainingPages = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, index) =>
            fetchMenuItems({
              page: index + 2,
              limit: 100,
            })
          )
        );

        const realItems = [
          ...(firstPage.items || []),
          ...remainingPages.flatMap((page) => page.items || []),
        ];

        if (!cancelled) {
          setResult({
            key: requestKey,
            items: realItems,
            failed: false,
          });
        }
      } catch {
        if (!cancelled) {
          setResult({
            key: requestKey,
            items: [],
            failed: true,
          });
        }
      }
    }

    loadAllMenuItems();

    return () => {
      cancelled = true;
    };
  }, [requestKey]);

  const updateParams = useCallback(
    (patch) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(patch).forEach(([key, value]) => {
        if (value) params.set(key, String(value));
        else params.delete(key);
      });

      if (!("page" in patch)) params.delete("page");

      const qs = params.toString();

      router.replace(qs ? `${pathname}?${qs}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const handleSearch = (q) => updateParams({ q });

  const handleChange = (key, value) => updateParams({ [key]: value });

  const handleReset = () => {
    setResetKey((key) => key + 1);
    router.replace(pathname, { scroll: false });
  };

  const handlePage = (page) => {
    updateParams({ page: page > 1 ? page : "" });

    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleQuickAdd = useCallback(
    (item) => {
      if (!cart?.addToCart) return;

      cart.addToCart({
        ...item,
        image: item.images?.[0] || "/images/pizza-2.jpg",
        unitPrice: Number(item.price) || 0,
        price: Number(item.price) || 0,
        isDemo: false,
      });
    },
    [cart]
  );

  const isLoading = result.key !== requestKey;
  const failed = !isLoading && result.failed;

  const allItems = useMemo(() => result.items, [result.items]);

  const allLocations = useMemo(() => {
    const realLocations = result.items
      .map((item) => item.location)
      .filter(Boolean);

    return [
      ...new Set([...locations, ...realLocations].filter(Boolean)),
    ].sort((a, b) => a.localeCompare(b));
  }, [locations, result.items]);

  const filteredItems = useMemo(() => {
    let filtered = [...allItems];

    if (values.q.trim()) {
      const keyword = values.q.trim().toLowerCase();

      filtered = filtered.filter((item) =>
        [
          item.itemName,
          item.description,
          item.category,
          item.vendor?.businessName,
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(keyword))
      );
    }

    if (values.category) {
      filtered = filtered.filter(
        (item) => item.category === values.category
      );
    }

    if (values.location) {
      filtered = filtered.filter(
        (item) =>
          item.location?.toLowerCase() === values.location.toLowerCase()
      );
    }

    if (values.sort === "price_asc") {
      filtered.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (values.sort === "price_desc") {
      filtered.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return filtered;
  }, [allItems, values.q, values.category, values.location, values.sort]);

  const total = filteredItems.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));

  const items = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;

    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  return (
    <>
      <div className="rounded-[2rem] border border-line bg-[#eef0e8] p-6 sm:p-9">
        <PageHeader
          eyebrow="Fresh from local kitchens"
          title="Browse Menu"
          description="Search, filter and sort pizzas, sides and desserts from approved local pizza shops."
        />

        <MenuFilters
          values={values}
          locations={allLocations}
          resetKey={resetKey}
          onSearch={handleSearch}
          onChange={handleChange}
          onReset={handleReset}
        />
      </div>

      <div ref={resultsRef} className="scroll-mt-24 pt-10">
        <div aria-live="polite" className="mb-6 min-h-7">
          {(isLoading || !failed) && (
            <span className="inline-flex items-center rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-bold text-ink-soft">
              {isLoading
                ? "Loading menu..."
                : `Showing ${items.length} of ${total} items`}
            </span>
          )}
        </div>

        {isLoading && <MenuGridSkeleton />}

        {failed && (
          <EmptyState
            title="Something went wrong"
            description="We could not load the menu right now. Please check your connection and try again."
            action={
              <button
                type="button"
                onClick={() => setRetry((number) => number + 1)}
                className="btn-dark focus-ring"
              >
                Try again
              </button>
            }
          />
        )}

        {!isLoading && !failed && items.length === 0 && (
          <EmptyState
            title="No pizza found"
            description="Nothing matches your search. Try a different keyword, area or category."
            action={
              <button
                type="button"
                onClick={handleReset}
                className="btn-dark focus-ring"
              >
                Clear all filters
              </button>
            }
          />
        )}

        {!isLoading && !failed && items.length > 0 && (
          <>
            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <MenuPizzaCard
                  key={item._id}
                  item={item}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                onChange={handlePage}
              />
            )}
          </>
        )}
      </div>
    </>
  );
}
