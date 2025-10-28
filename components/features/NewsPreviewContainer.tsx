import { News } from "@/types/response";
import { NewsPreview } from "./NewsPreview";
import { getNewsOne } from "@/lib/action";

type NewsPreviewCointainerProps = {
  id: string;
};

export async function NewsPreviewCointainer({
  id,
}: NewsPreviewCointainerProps) {
  const news: News = await getNewsOne(id);

  return <NewsPreview news={news} />;
}
