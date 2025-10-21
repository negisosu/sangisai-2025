"use client"

import Image from "next/image";
import { RotateContainer } from "../elements/RotateContainer";
import { motion } from "framer-motion"
import { ChevronDown } from 'lucide-react';

export function HomeMain() {

    return(
        <div className="w-screen h-screen min-h-screen relative overflow-x-hidden">
            {/** 産技祭文字 */}
            <div className="w-screen h-screen flex items-center justify-center absolute top-0 left-0 -z-30">
                <div>
                    <motion.div
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 0.5
                    }}
                    >
                        <Image
                        src={"/union/union_sann.png"}
                        alt=""
                        width={1000}
                        height={1000}
                        className="lg:w-[200px] md:w-[180px] sm:w-[150px] w-[130px] h-auto"
                        />
                    </motion.div>
                    <motion.div
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 0.75
                    }}
                    >
                        <Image
                        src={"/union/union_gi.png"}
                        alt=""
                        width={1000}
                        height={1000}
                        className="lg:w-[200px] md:w-[180px] sm:w-[150px] w-[130px] h-auto"
                        />
                    </motion.div>
                    <motion.div
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 1
                    }}
                    >
                        <Image
                        src={"/union/union_sai.png"}
                        alt=""
                        width={1000}
                        height={1000}
                        className="lg:w-[200px] md:w-[180px] sm:w-[150px] w-[130px] h-auto"
                        />
                    </motion.div>
                </div>
            </div>
            {/** 歯車赤 */}
            <div className="flex items-center justify-center absolute lg:-top-[20%] md:-top-[10%] -left-[2%] -z-40">
                <RotateContainer delay={0.3}>
                    <Image
                    src={"/haguruma/haguruma1.png"}
                    alt=""
                    width={1000}
                    height={1000}
                    className="lg:w-[500px] md:w-[400px] sm:w-[350px] w-[250px] h-auto"
                    />
                </RotateContainer>
            </div>
            {/** 歯車青 */}
            <div className="flex items-center justify-center absolute lg:top-[0%] md:top-[5%] sm:top-[10%] top-[15%] -right-[5%] -z-40">
                <RotateContainer delay={-0.5}>
                    <Image
                    src={"/haguruma/haguruma2.png"}
                    alt=""
                    width={1000}
                    height={1000}
                    className="lg:w-[500px] md:w-[400px] sm:w-[350px] w-[250px] h-auto"
                    />
                </RotateContainer>
            </div>
            {/** 歯車黄 */}
            <div className="flex items-center justify-center absolute top-[50%] -left-[1%] -z-40">
                <RotateContainer delay={-0.2}>
                    <Image
                    src={"/haguruma/haguruma3.png"}
                    alt=""
                    width={1000}
                    height={1000}
                    className="lg:w-[500px] md:w-[400px] sm:w-[350px] w-[250px] h-auto"
                    />
                </RotateContainer>
            </div>
            {/** 歯車緑 */}
            <div className="flex items-center justify-center absolute top-[60%] -right-[2%] -z-40">
                <RotateContainer delay={0.4}>
                    <Image
                    src={"/haguruma/haguruma4.png"}
                    alt=""
                    width={1000}
                    height={1000}
                    className="lg:w-[500px] md:w-[400px] sm:w-[350px] w-[250px] h-auto"
                    />
                </RotateContainer>
            </div>
            {/** 下矢印 */}
            <motion.div
            className="w-screen h-[10%] flex flex-col items-center justify-center absolute bottom-0 text-white"
            initial={{
                opacity: 0
            }}
            animate={{
                opacity: 1
            }}
            transition={{
                duration: 0.5,
                delay: 1.25
            }}
            >
                <div>コンテンツはこちら</div>
                <ChevronDown/>
            </motion.div>
        </div>
    )
}