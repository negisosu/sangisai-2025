import { ReactNode } from "react"

type PageContentProps = {
    children: ReactNode
}

export function PageContent({ children }: PageContentProps) {
    return(
        <div className="flex flex-col space-y-32 lg:px-32 lg:py-64 md:px-28 md:py-56 sm:px-20 sm:py-40 px-10 py-20">
            {children}
        </div>
    )
}