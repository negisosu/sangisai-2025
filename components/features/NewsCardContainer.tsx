import { apiFetch } from "@/lib/fetcher";
import { NewsCard } from "./NewsCard";
import { client } from "@/lib/client";
import { News } from "@/types/response";


type NewsCardContainerProps = {
    length?: number
    isMoreButton?: boolean
}

export async function NewsCardContainer({ length = 100, isMoreButton = true }: NewsCardContainerProps) {

    const news = await client.getAllContents<News>({
        endpoint: "news",
    })

    return(
        <NewsCard news={news.slice(0,length)} isMoreButton={isMoreButton}/>
    )
}