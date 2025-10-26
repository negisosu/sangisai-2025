import clsx from "clsx"
import { ReactNode } from "react"

type PageTitleProps = {
    children: ReactNode,
    size?: "small" | "large"
}

export function PageTitle({ children, size = "large" }: PageTitleProps) {
    return(
        <div className={clsx(
            size === "small"
            ? "w-screen h-[10vh] md:flex hidden items-center justify-center lg:text-4xl md:text-3xl sm:text-2xl text-xl text-white underline"
            : "w-screen h-[75vh] flex items-center justify-center lg:text-6xl md:text-5xl sm:text-4xl text-3xl text-white underline"
        )}>
            {children}
        </div>
    )
}