import { ComingSoon } from "@/components/elements/ComingSoon";
import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { MapCardContainer } from "@/components/features/MapCardContainer";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const { floor = "1" } = await searchParams;

  const floorNum = Number(floor);

  return (
    <>
      <HeaderMobile />
      <PageTitle>会場マップ</PageTitle>
      <HeaderDesktop />
      <PageContent>
        <MapCardContainer floor={floorNum} />
      </PageContent>
    </>
  );
}
