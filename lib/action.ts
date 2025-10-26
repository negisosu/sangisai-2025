"use server"

import { News } from "@/types/response"
import { client } from "./client"

export async function getNews() {

}

export async function getNewsOne(id: string): Promise<News> {
    try{
        const news = await client.get<News>({
            endpoint: "news",
            contentId: id
        })
        return news
    }catch(err){
        console.error(err)
        throw err
    }
}