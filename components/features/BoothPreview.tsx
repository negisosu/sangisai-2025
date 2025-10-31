import { Booth } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { MapPin } from "lucide-react";
import Link from "next/link";

type BoothPreviewProps = {
  booth: Booth;
};

export function BoothPreview({ booth }: BoothPreviewProps) {
  return (
    <Card>
      <CardHeader className="md:space-y-8 space-y-4">
        <div className="w-full flex items-center justify-center">
          <Image
            src={booth.image.url}
            alt=""
            width={1000}
            height={1000}
            className="lg:w-[50%] md:w-[60%] sm:w-[70%] w-[80%] h-auto"
            unoptimized
          />
        </div>
        <CardTitle className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
          {booth.boothName}
        </CardTitle>
        <div className="lg:text-xl md:text-lg text-sm">{booth.groupName}</div>
        <Link
          href={`/map?floor=${booth.floor}`}
          className="flex items-center gap-1 lg:text-xl md:text-lg text-sm"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-blue-500 hover:text-blue-400 hover:underline">
            {booth.location}
          </span>
        </Link>
      </CardHeader>
      <CardContent>
        <div
          className="news-content text-sm sm:text-base md:text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: booth.body }}
        />
      </CardContent>
    </Card>
  );
}
