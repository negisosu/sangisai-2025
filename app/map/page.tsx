import { ComingSoon } from "@/components/elements/ComingSoon";
import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";

export default function Page() {
    return(
        <>
            <HeaderMobile/>
            <PageTitle>
                会場マップ
            </PageTitle>
            <HeaderDesktop/>
            <PageContent>
                <ComingSoon/>
            </PageContent>
        </>
    )
}