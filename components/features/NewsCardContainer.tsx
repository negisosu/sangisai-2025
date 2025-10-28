import { NewsCard } from "./NewsCard";
import { getNews } from "@/lib/action";


type NewsCardContainerProps = {
    limit?: number
    isMoreButton?: boolean
}

export async function NewsCardContainer({ limit = 100, isMoreButton = true }: NewsCardContainerProps) {

    const news = await getNews(limit)

    console.log(news)

    return(
        <NewsCard news={news} isMoreButton={isMoreButton}/>
    )
}