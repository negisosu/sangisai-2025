import { News } from "@/types/response"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import "@/styles/news-content.css"

type NewsPreviewProps = {
    news: News
}

export function NewsPreview({ news }: NewsPreviewProps) {

    console.log(news)

    return(
        <Card>
            <CardHeader>
                <div className="text-sm sm:text-base md:text-lg text-gray-600 mb-2">
                    {news.createdAt.split("T")[0].replace(/-/g, "/")}
                </div>
                <CardTitle className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold leading-tight">
                    {news.title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div
                    className="news-content text-sm sm:text-base md:text-lg leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: news.body}}
                />
            </CardContent>
        </Card>
    )
}