"use client";

import { motion } from "framer-motion";
import { Circle } from "lucide-react";
import { cn } from "@/utils/cn";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-white/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border border-white/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

interface HeroGeometricProps {
    title1: string;
    title2: string;
    subtitle: string;
    bulletPoints: string[];
    ctaButton: {
        mainText: string;
        subText: string;
    };
    onCtaClick: () => void;
}

export function HeroGeometric({
    title1,
    title2,
    subtitle,
    bulletPoints,
    ctaButton,
    onCtaClick,
}: HeroGeometricProps) {
    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1],
            },
        }),
    };

    const buttonVariants = {
        hover: {
            scale: 1.05,
            transition: {
                duration: 0.3,
                ease: "easeInOut",
            },
        },
        tap: {
            scale: 0.95,
        },
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] via-transparent to-rose-500/[0.03] blur-3xl" />

            <div className="absolute inset-0 overflow-hidden">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-indigo-500/[0.15]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />

                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-rose-500/[0.15]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-violet-500/[0.15]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 pt-20 md:pt-24">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-8"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                                {title1}
                            </span>
                            <br />
                            <span className="text-white">
                                {title2}
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400">
                            {subtitle}
                        </p>
                    </motion.div>

                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col items-center gap-6 mb-12"
                    >
                        {bulletPoints.map((point, index) => (
                            <div key={index} className="flex items-center font-medium justify-center gap-3">
                                <span className="text-emerald-400 text-xl">✓</span>
                                <span className="text-gray-300 text-lg">{point}</span>
                            </div>
                        ))}
                    </motion.div>

                    <motion.button
                        custom={3}
                        variants={{
                            ...fadeUpVariants,
                            ...buttonVariants
                        }}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        whileTap="tap"
                        onClick={onCtaClick}
                        className="group relative px-12 py-4 text-xl font-bold text-white bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full shadow-lg hover:shadow-emerald-500/25"
                    >
                        <span className="relative z-10 flex flex-col items-center justify-center">
                            <span>{ctaButton.mainText}</span>
                            <span className="text-sm font-normal opacity-90">{ctaButton.subText}</span>
                        </span>
                        <motion.div 
                            className="absolute inset-0 rounded-full bg-white/20 opacity-0 blur-xl"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 0.2 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.button>
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
        </div>
    );
}