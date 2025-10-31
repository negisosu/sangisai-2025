import { getBooths } from "@/lib/action";
import { BoothCard } from "./BoothCard";

type BoothCardContainerProps = {
  query: string;
  tag: string;
  floor: number;
};

export async function BoothCardContainer({
  query,
  tag,
  floor,
}: BoothCardContainerProps) {
  const booths = await getBooths(100, 1, query, tag, floor, true);

  return <BoothCard booths={booths} />;
}
