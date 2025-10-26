import { dotGothic } from "@/lib/fonts";

export function ComingSoon() {
    return(
        <div className={`${dotGothic.className} w-full flex items-center justify-center font-bold text-white lg:text-4xl md:text-3xl sm:text-2xl text-xl`}>
            近日公開
        </div>
    )
}