import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { ScrollViewContainer } from "@/components/elements/ScrollViewContainer";
import { BoothCardContainer } from "@/components/features/BoothCardContainer";
import { Suspense } from "react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const { query = "", tag = "", floor = "" } = await searchParams;

  const floorNum = Number(floor);

  return (
    <>
      <HeaderMobile />
      <PageTitle>出店</PageTitle>
      <HeaderDesktop />
      <PageContent>
        <Suspense>
          <ScrollViewContainer>
            <BoothCardContainer query={query} tag={tag} floor={floorNum} />
          </ScrollViewContainer>
        </Suspense>
      </PageContent>
    </>
  );
}
