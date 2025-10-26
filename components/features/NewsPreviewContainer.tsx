import { client } from "@/lib/client"
import { News } from "@/types/response"
import { NewsPreview } from "./NewsPreview"

type NewsPreviewCointainerProps = {
    id: string
}

export async function NewsPreviewCointainer({ id }: NewsPreviewCointainerProps) {

    const news = await client.get<News>({
        endpoint: "news",
        contentId: id
    })

    return <NewsPreview news={news}/>
}