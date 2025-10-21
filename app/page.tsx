
import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { HomeMain } from "@/components/features/HomeMain";

export default function Home() {

  return (
    <div className="h-[5000px]">
      <HeaderMobile/>
      <HomeMain/>
      <HeaderDesktop/>
      <PageContent>
        a
      </PageContent>
    </div>
  );
}
