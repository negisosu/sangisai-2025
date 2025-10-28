import { getBooths } from "@/lib/action";
import { BoothCard } from "./BoothCard";

type BoothCardContainerProps = {
  query: string;
  tag: string;
};

export async function BoothCardContainer({
  query,
  tag,
}: BoothCardContainerProps) {
  const booths = await getBooths(100, 1, query, tag);

  return <BoothCard booths={booths} />;
}
