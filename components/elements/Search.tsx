"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export function Search() {
  const searchparams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchparams);
    if (term) {
      params.set("query", term);
    } else {
      params.set("query", term);
      params.delete("query");
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, 300);

  return (
    <div className="w-full">
      <label className="p-2" htmlFor="search">
        検索
      </label>
      <input
        className="w-full border md:p-2 p-1 rounded-[0.5vw]"
        id="search"
        placeholder="出店を検索"
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        defaultValue={searchparams.get("query")?.toString()}
      />
    </div>
  );
}
