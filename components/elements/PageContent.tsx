import { ReactNode } from "react"

type PageContentProps = {
    children: ReactNode
}

export function PageContent({ children }: PageContentProps){
    return(
        <div className="w-screen flex flex-col p-32">
            {children}
        </div>
    )
}