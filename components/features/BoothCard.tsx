import { Booth } from "@/types/response";
import { Search } from "../elements/Search";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { dotGothic } from "@/lib/fonts";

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
            </CardContent>
        </Card>
    )
}