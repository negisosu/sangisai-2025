"use client"

import clsx from "clsx"
import { Menu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const navs: {
    label: string,
    url: string
}[] = [
    {
        label: "ホーム",
        url: "/"
    },
    {
        label: "出店",
        url: "/exhibition"
    },
    {
        label: "アクセス",
        url: "/access"
    },
]

export function HeaderDesktop() {
    return(
        <div className="hidden md:block w-full sticky left-0 top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/20 border-y border-border/20 text-white font-bold">
            <div className=" w-full h-16 flex items-center justify-center">
                <div className="flex items-center gap-8">
                    {navs.map((nav) => (
                        <Link href={nav.url} className="p-4 hover:scale-110 transition-all" key={nav.label}>
                            {nav.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function HeaderMobile() {

    const [open, setOpen] = useState(false)

    return(
        <div className="md:hidden w-screen fixed top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/20 border-y border-border/20 text-white font-bold">
            {/** ヘッダー */}
            <div className="h-16 flex items-center justify-between">
                {/** ロゴ */}
                <Link href={"/"} className="h-16 w-[25%] p-4 flex items-center justify-center">
                    <Image
                    src={"/union/Union_yoko.png"}
                    alt=""
                    width={1000}
                    height={1000}
                    className="h-auto w-24"
                    />
                </Link>
                {/** ボタン */}
                <div className="h-16 w-16 flex items-center justify-center" onClick={() => setOpen(!open)}>
                    <Menu className="h-6 w-6"/>
                </div>
            </div>
            {/** メニュー */}
            <div className={clsx(
                "max-h-0 overflow-hidden transition-all duration-300",
                open && "max-h-96"
            )}>
                <div className="flex flex-col">
                    {navs.map((nav) => (
                        <Link href={nav.url} className="flex items-center justify-center h-16" key={nav.label}>
                            {nav.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}