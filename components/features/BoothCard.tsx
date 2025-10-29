"use client";

import { Booth } from "@/types";
import { Search } from "../elements/Search";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { dotGothic } from "@/lib/fonts";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { SelectTag } from "../elements/SelectTag";
import { SelectFloor } from "../elements/SelectFloor";

type BoothCardProps = {
  booths: Booth[];
};

export function BoothCard({ booths }: BoothCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle
          className={`${dotGothic.className} text-lg sm:text-xl md:text-2xl lg:text-3xl`}
        >
          出店一覧
        </CardTitle>
      </CardHeader>
      <CardContent className="md:space-y-8 space-y-4">
        <Search />
        <div className="w-full flex justify-between gap-4">
          <SelectTag />
          <SelectFloor />
        </div>
        {/** 一覧 */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {booths.map((booth) => (
            <Link
              key={booth.id}
              href={`/booth/${booth.id}`}
              className=" w-full block border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* メインイメージ */}
              <div className="relative w-full h-48">
                <Image
                  src={booth.image.url}
                  alt=""
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-4 space-y-3">
                {/* 出店名 */}
                <h3 className="text-xl font-bold">{booth.boothName}</h3>
                {/* 団体名 */}
                <p className="text-sm text-muted-foreground">
                  {booth.groupName}
                </p>
                {/* 場所 */}
                <div className="flex items-center gap-1 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{booth.location}</span>
                </div>
                {/* 本文の一部 */}
                <div className="md:block hidden">
                  <div
                    className="md:text-sm text-xs line-clamp-3 text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: booth.body }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
