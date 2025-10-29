import { HeaderDesktop, HeaderMobile } from "@/components/elements/Header";
import { PageContent } from "@/components/elements/PageContent";
import { PageTitle } from "@/components/elements/PageTitle";
import { ScrollViewContainer } from "@/components/elements/ScrollViewContainer";
import { BoothPreviewContainer } from "@/components/features/BoothPreviewContainer";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return (
    <>
      <HeaderMobile />
      <PageTitle size="small">出店</PageTitle>
      <HeaderDesktop />
      <PageContent>
        <ScrollViewContainer>
          <BoothPreviewContainer id={id} />
        </ScrollViewContainer>
      </PageContent>
    </>
  );
}
