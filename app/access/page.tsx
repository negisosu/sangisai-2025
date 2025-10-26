import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { AccessInfo } from "@/components/features/AccessInfo";
import { GoogleMap } from "@/components/features/GoogleMap";

export default function Page() {
    return(
        <>
            <HeaderMobile/>
            <PageTitle>
                アクセス
            </PageTitle>
            <HeaderDesktop/>
            <PageContent>
            <AccessInfo/>
            <GoogleMap/>
            </PageContent>
        </>
    )
}