"use client"

import { dotGothic } from "@/lib/fonts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { News } from "@/types/response";

type NewsCardProps = {
    news: News[]
    isMoreButton?: boolean
}

export function NewsCard({ news, isMoreButton = true }: NewsCardProps) {

    const viewButton = isMoreButton && news.length != 0

    return(
        <Card className={`${dotGothic.className}`}>
        <CardHeader>
            <CardTitle className="text-center font-bold underline md:text-4xl sm:text-3xl text-2xl">
                News
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
        {news.length == 0 ? (
            <div className="w-full h-32 flex items-center justify-center">
                <div>
                    お知らせがありません
                </div>
            </div>
        ) : (
            <div className="space-y-3">
            {news.map((item, i) => (
                <motion.div
                key={item.id}
                initial={{
                    opacity: 0,
                    y: 10
                }}
                whileInView={{
                    opacity: 1,
                    y: 0
                }}
                viewport={{
                    amount: 0.5,
                    once: true
                }}
                transition={{
                    duration: 0.2,
                    delay: (i + 1) * 0.2
                }}
                >
                    <Link
                    href={`/news/${item.id}`}
                    className="block p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                    >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="text-sm text-muted-foreground shrink-0">{item.createdAt.split("T")[0].replace(/-/g, "/")}</span>
                        <span className="text-base sm:text-lg">{item.title}</span>
                    </div>
                    </Link>
                </motion.div>
            ))}
            </div>
        )}
        {/* 全件表示ボタン */}
        {viewButton && (
            <div className="flex justify-center pt-4">
            <Button asChild variant="outline" size="lg" className="font-bold bg-transparent">
                <Link href="/news">全件表示</Link>
            </Button>
        </div>
        )}
    </CardContent>
    </Card>
    )
}