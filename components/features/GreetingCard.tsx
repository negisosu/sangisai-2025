import { Greeting } from "@/lib/constants"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"
import Image from "next/image"
import { dotGothic } from "@/lib/fonts"

type GreetingCardProps = {
    greeting: Greeting
}

export function GreetingCard({ greeting }:GreetingCardProps) {
    return(
        <Card>
            <CardHeader className={`${dotGothic.className}`}>
                <CardTitle className="text-center font-bold underline md:text-4xl sm:text-3xl text-2xl">
                    Greeting
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 lg:text-2xl md:text-xl text-lg">
                <div className="w-full flex items-center justify-center">
                    <Image
                    src={greeting.imageUrl}
                    alt=""
                    width={1000}
                    height={1000}
                    className="md:w-[60%] w-[80%] h-auto border"
                    />
                </div>
                <div className="lg:space-y-4 md:space-y-2 sm:space-y-2 space-y-1">
                    {greeting.body.map((item, i) => (
                        <div key={i}>
                            {item}
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-end lg:text-xl md:text-lg text-sm font-semibold">
                {greeting.name}
            </CardFooter>
        </Card>
    )
}