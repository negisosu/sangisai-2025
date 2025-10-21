import Image from "next/image";

export function Background() {
    return(
        <div className=" fixed inset-0 w-screen h-[100dvh] -z-40">
            <Image
            src={"/mon_haikei.png"}
            alt="背景"
            width={1000}
            height={1000}
            className="inset-0 h-[100dvh]"
            />
        </div>
    )
}