"use client";

import { Search } from "../elements/Search";
import { SelectFloor } from "../elements/SelectFloor";
import { SelectTag } from "../elements/SelectTag";

export function BoothCardInputs() {
  return (
    <>
      <Search />
      <div className="w-full flex justify-between gap-4">
        <SelectTag />
        <SelectFloor />
      </div>
    </>
  );
}
