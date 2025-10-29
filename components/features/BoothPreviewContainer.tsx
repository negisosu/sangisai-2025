import { getBoothOne } from "@/lib/action";
import { BoothPreview } from "./BoothPreview";

type BoothPreviewContainerProps = {
  id: string;
};

export async function BoothPreviewContainer({
  id,
}: BoothPreviewContainerProps) {
  const booth = await getBoothOne(id);

  return <BoothPreview booth={booth} />;
}
