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

const floors: number[] = [1, 2, 3, 4, 5, 6, 7];

export function SelectFloor() {
  const searchparams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSelect = (value: string) => {
    const params = new URLSearchParams(searchparams);

    if (value == "none") {
      params.set("floor", value);
      params.delete("floor");
    } else if (value) {
      params.set("floor", value);
    } else {
      params.set("floor", value);
      params.delete("floor");
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="w-full">
      <label className="p-2">階層選択</label>
      <Select
        onValueChange={(e) => handleSelect(e)}
        defaultValue={searchparams.get("floor")?.toString()}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="階層を選択" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="none">なし</SelectItem>
            {floors.map((floor) => (
              <SelectItem key={floor} value={String(floor)}>
                {floor}F
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
