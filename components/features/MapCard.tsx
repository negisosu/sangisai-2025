"use client";

import { Booth } from "@/types";
import { Card, CardContent, CardHeader } from "../ui/card";
import { SelectFloor } from "../elements/SelectFloor";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

type MapCardProps = {
  booths: Booth[];
};

export function MapCard({ booths }: MapCardProps) {
  const searchparams = useSearchParams();
  return (
    <Card>
      <CardHeader>
        <SelectFloor isNothing={false} />
      </CardHeader>
      <CardContent className="space-y-4">
        {/** 画像 */}
        <Image
          src={`/map/${searchparams.get("floor") || "1"}F.png`}
          alt=""
          width={1000}
          height={1000}
          className="w-full h-auto border shadow-lg"
        />
        {/** 出店 */}
        <div className="grid md:grid-cols-2 grid-cols-1 space-y-8">
          {booths.map((booth) => (
            <div className="flex gap-4 h-8" key={booth.id}>
              <div className="flex items-center justify-center">
                <div className=" rounded-full w-8 h-8 border-4 border-black flex items-center justify-center font-bold">
                  {booth.mapNumber}
                </div>
              </div>
              <Link
                href={`/booth/${booth.id}`}
                className="h-8 flex items-center text-xl text-blue-500 hover:text-blue-400 hover:underline"
              >
                {booth.boothName}
              </Link>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
