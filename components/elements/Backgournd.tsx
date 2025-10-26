import Image from "next/image";

export function Background() {
    return(
        <div className=" fixed inset-0 h-[100dvh] -z-50">
            <Image
            src={"/mon_haikei.png"}
            alt="背景"
            width={1000}
            height={1000}
            className="w-screen h-[100dvh]"
            />
        </div>
    )
}