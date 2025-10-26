import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { NewsPreviewCointainer } from "@/components/features/NewsPreviewContainer";

type PageProps = {
    params: Promise<{ id: string }>
}

export default async function Page({ params }: PageProps){

    const { id } = await params;

    return(
        <>
        <HeaderMobile/>
        <PageTitle size="small">
            NEWS
        </PageTitle>
        <HeaderDesktop/>
        <PageContent>
            <NewsPreviewCointainer id={id}/>
        </PageContent>
        </>
    )
}