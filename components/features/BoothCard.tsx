import { Booth } from "@/types/response";
import { Search } from "../elements/Search";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { dotGothic } from "@/lib/fonts";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Image from "next/image";

type BoothCardProps = {
    booths: Booth[]
}

export function BoothCard({ booths }: BoothCardProps) {
    return(
        <Card>
            <CardHeader>
                <CardTitle className={`${dotGothic.className} text-lg sm:text-xl md:text-2xl lg:text-3xl`}>
                    出店一覧
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Search/>
                {/** タグ選択 */}
                {/** 階数選択？ */}
                {/** 一覧 */}
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 py-8 sm:py-12 md:py-16 lg:py-24">
                    {booths.map((booth) => (
                        <Link
                        key={booth.id}
                        href={`/booth/${booth.id}`}
                        className=" w-full block border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                        >
                        {/* メインイメージ */}
                        <div className="relative w-full h-48">
                            <Image
                            src={booth.image.url}
                            alt=""
                            fill
                            className="object-cover"
                            />
                        </div>
                        <div className="p-4 space-y-3">
                            {/* 出店名 */}
                            <h3 className="text-xl font-bold">{booth.boothName}</h3>
                            {/* 団体名 */}
                            <p className="text-sm text-muted-foreground">{booth.groupName}</p>
                            {/* 場所 */}
                            <div className="flex items-center gap-1 text-sm">
                            <MapPin className="w-4 h-4" />
                            <span>{booth.location}</span>
                            </div>
                            {/* 本文の一部 */}
                            <div className="md:block hidden">
                                <div
                                className="md:text-sm text-xs line-clamp-3 text-muted-foreground"
                                dangerouslySetInnerHTML={{ __html: booth.body }}
                                />
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}