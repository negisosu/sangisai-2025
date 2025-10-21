"use client"

import { delay, motion, useScroll, useTransform } from "framer-motion"
import { ReactNode } from "react"

type RotateContainerProps = {
    children: ReactNode
    delay?: number
}

export function RotateContainer({ children, delay = 1 }: RotateContainerProps) {

    const { scrollY } = useScroll()
    const rotate = useTransform(scrollY, value => value * delay)

    return(
        <motion.div
        style={{
            rotate: rotate
        }}
        >
            {children}
        </motion.div>
    )
}