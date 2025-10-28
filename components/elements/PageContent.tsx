import { ReactNode } from "react"

type PageContentProps = {
    children: ReactNode
}

export function PageContent({ children }: PageContentProps) {
    return(
        <div className="flex flex-col space-y-32 lg:px-28 lg:py-64 md:px-20 md:py-56 sm:px-10 sm:py-40 px-10 py-20">
            {children}
        </div>
    )
}