import { ComingSoon } from "@/components/elements/ComingSoon";
import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { ScrollViewContainer } from "@/components/elements/ScrollViewContainer";
import { About } from "@/components/features/About";
import { GreetingCard } from "@/components/features/GreetingCard";
import { HomeMain } from "@/components/features/HomeMain";
import { NewsCardContainer } from "@/components/features/NewsCardContainer";
import { chairpersonGreeting, principalGreeting } from "@/lib/constants";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <HeaderMobile />
      <HomeMain />
      <HeaderDesktop />
      <PageContent>
        <ScrollViewContainer>
          <About />
        </ScrollViewContainer>
        <ScrollViewContainer>
          <Suspense fallback={<></>}>
            <NewsCardContainer length={5} />
          </Suspense>
        </ScrollViewContainer>
        <ComingSoon />
        <ComingSoon />
        {/* <ScrollViewContainer>
          <GreetingCard greeting={principalGreeting}/>
        </ScrollViewContainer>
        <ScrollViewContainer>
          <GreetingCard greeting={chairpersonGreeting}/>
        </ScrollViewContainer> */}
      </PageContent>
    </>
  );
}
