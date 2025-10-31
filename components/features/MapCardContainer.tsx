import { getBooths } from "@/lib/action";
import { MapCard } from "./MapCard";

type MapCardContainerProps = {
  floor: number;
};

export async function MapCardContainer({ floor }: MapCardContainerProps) {
  const booths = await getBooths(100, 1, "", "", floor, true);

  return <MapCard booths={booths} />;
}
