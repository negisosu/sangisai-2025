import { Geist, Geist_Mono, Zen_Kurenaido, DotGothic16, Hina_Mincho } from "next/font/google";

export const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

export const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const zenKurenaido = Zen_Kurenaido({
    variable: "--font-zen-kurenaido",
    subsets: ['latin'],
    weight: ['400']
})

export const dotGothic = DotGothic16({
    variable: "--font-dot-gohic",
    subsets: ['latin'],
    weight: ['400']
})

export const hinaMicho = Hina_Mincho({
    variable: "--font-hina-micho",
    subsets: ['latin'],
    weight: ['400']
})