import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { NewsCardContainer } from "@/components/features/NewsCardContainer";
import { Suspense } from "react";

export default function Page() {
    return(
        <>
        <HeaderMobile/>
        <PageTitle size="small">
            NEWS
        </PageTitle>
        <HeaderDesktop/>
        <PageContent>
            <Suspense fallback={<></>}>
                <NewsCardContainer isMoreButton={false}/>
            </Suspense>
        </PageContent>
        </>
    )
}