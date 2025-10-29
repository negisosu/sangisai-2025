"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { BoothTag } from "@/types";

const tags: BoothTag = ["飲食", "物販", "展示", "イベント"];

export function SelectTag() {
  const searchparams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSelect = (value: string) => {
    const params = new URLSearchParams(searchparams);
    if (value == "none") {
      params.set("tag", value);
      params.delete("tag");
    } else if (value) {
      params.set("tag", value);
    } else {
      params.set("tag", value);
      params.delete("tag");
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="w-full">
      <label className="p-2">タグ選択</label>
      <Select
        onValueChange={(e) => handleSelect(e)}
        defaultValue={searchparams.get("tag")?.toString()}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="タグを選択" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="none">なし</SelectItem>
            {tags.map((tag) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
