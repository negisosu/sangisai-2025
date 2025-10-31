import { ComingSoon } from "@/components/elements/ComingSoon";
import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { StageCard } from "@/components/features/StageCard";

export default function Page() {
  return (
    <>
      <HeaderMobile />
      <PageTitle>ステージ企画</PageTitle>
      <HeaderDesktop />
      <PageContent>
        <StageCard />
      </PageContent>
    </>
  );
}
