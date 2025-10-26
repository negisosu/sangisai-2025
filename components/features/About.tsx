import { dotGothic } from "@/lib/fonts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";

export function About() {
    return(
        <Card className={`${dotGothic.className}`}>
            <CardHeader>
                <CardTitle className="text-center font-bold underline md:text-4xl sm:text-3xl text-2xl">
                    About
                </CardTitle>
            </CardHeader>
            <CardContent className="relative">
                <div className="flex flex-col space-y-12 lg:text-2xl md:text-xl sm:text-lg text-sm z-20">
                    <div>日時：2025年11月1日（土）・11月2日（日）</div>
                    <div>時間：09:30~16:30（最終入場 16:00）</div>
                    <div>名称：産技祭</div>
                    <div>入場料無料/予約不要</div>
                    <div className="lg:text-xl">※駐車場はありません。公共交通機関をつかってご来場ください。</div>
                </div>
                <Image
                src={"/humanIllust/maid_boy.png"}
                alt=""
                width={1000}
                height={1000}
                className=" absolute bottom-[10%] right-[10%] w-24 h-auto z-10"
                />
            </CardContent>
        </Card>
    )
}