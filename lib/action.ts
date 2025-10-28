"use server"

import { Booth, News } from "@/types/response"
import { client } from "./client"

const revalidateTime = Number(process.env.REVALIDATE_TIME) || 3600

const customRequestInit = {
    next: {
        revalidate: revalidateTime
    }
}

export async function getNewsOne(id: string): Promise<News> {
    try{
        const news = await client.get<News>({
            endpoint: "news",
            contentId: id,
            customRequestInit
        })
        return news
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function getNews(limit: number = 100, page: number = 1): Promise<News[]> {

    const offset = limit * (page - 1)

    try{
        const news = await client.getList<News>({
            endpoint: "news",
            queries: {
                limit: limit,
                offset: offset
            },
            customRequestInit
        })

        return news.contents
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function getBoothOne(id: string): Promise<Booth> {
    try{
        const booth = await client.get<Booth>({
            endpoint: "booth",
            contentId: id,
            customRequestInit
        })

        return booth
    }catch(err){
        console.error(err)
        throw err
    }
}

export async function getBooths(limit: number = 100, page: number = 1, q: string = "", tag: string = "", floor: number = 0): Promise<Booth[]> {

    const offset = limit * (page - 1)

    const tagFilter = tag != "" ? `tag[equals]${tag}` : ""
    const floorFilter = floor != 0 ? `[and]floor[equals]${String(floor)}` : ""

    console.log(tagFilter, floorFilter)

    try{
        const booths = await client.getList<Booth>({
            endpoint: "booth",
            queries: {
                limit: limit,
                offset: offset,
                q: q,
                filters: `${tagFilter}${floorFilter}`
            },
            customRequestInit
        })

        console.log(booths)

        return booths.contents
    }catch(err){
        console.error(err)
        throw err
    }
}