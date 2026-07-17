'use client';

import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiSpotify, SiInstagram } from "react-icons/si";
import { portfolioData } from "@/data/portfolio";

export const BlogBento = () => {
    return (
        <div className="w-full py-16">
            <div className="mx-auto max-w-5xl px-4">
                {/* Main Grid */}
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.05 }}
                    className="grid grid-cols-12 gap-4"
                >
                    {/* Header Block - Left Side */}
                    <Block className="col-span-12 md:col-span-4">
                        <img
                            src="/about/famouxsss.webp"
                            alt="유명현 프로필"
                            className="mb-3 size-12 rounded-full"
                        />
                        <h1 className="mb-4 text-xl font-medium leading-tight">
                            안녕하세요, 유명현입니다.{" "}
                            <span className="text-muted-foreground">
                                끊김에도 버티는 임베디드 AI와 로보틱스 시스템을 만듭니다.
                            </span>
                        </h1>
                        <a
                            href={`mailto:${portfolioData.personal.email}`}
                            className="flex items-center gap-1 text-red-400 hover:underline text-sm"
                        >
                            연락하기 <FiArrowRight />
                        </a>
                    </Block>

                    {/* Social Blocks - SQUARE 2x2 Grid on Right */}
                    <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-4">
                        <Block
                            whileHover={{ rotate: "2.5deg", scale: 1.05 }}
                            className="aspect-square bg-gradient-to-br from-blue-500 to-blue-600"
                        >
                            <a
                                href={portfolioData.personal.socialLinks.find(s => s.platform === 'LinkedIn')?.url || "https://linkedin.com"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid h-full place-content-center text-2xl text-white"
                            >
                                <FiLinkedin />
                            </a>
                        </Block>

                        <Block
                            whileHover={{ rotate: "-2.5deg", scale: 1.05 }}
                            className="aspect-square bg-gradient-to-br from-gray-700 to-gray-900"
                        >
                            <a
                                href={portfolioData.personal.socialLinks.find(s => s.platform === 'GitHub')?.url || "https://github.com"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid h-full place-content-center text-2xl text-white"
                            >
                                <FiGithub />
                            </a>
                        </Block>

                        <Block
                            whileHover={{ rotate: "-2.5deg", scale: 1.05 }}
                            className="aspect-square bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400"
                        >
                            <a
                                href={portfolioData.personal.socialLinks.find(s => s.platform === 'Instagram')?.url || "https://instagram.com"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid h-full place-content-center text-2xl text-white"
                            >
                                <SiInstagram />
                            </a>
                        </Block>

                        <Block
                            whileHover={{ rotate: "2.5deg", scale: 1.05 }}
                            className="aspect-square bg-gradient-to-br from-green-500 to-green-600"
                        >
                            <a
                                href="https://open.spotify.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid h-full place-content-center text-2xl text-white"
                            >
                                <SiSpotify />
                            </a>
                        </Block>
                    </div>

                    {/* About Block */}
                    <Block className="col-span-12 text-base leading-relaxed">
                        <p>
                            <span className="text-foreground font-medium">아이디어를 실제로 동작하는 시스템으로 구현합니다.</span>{" "}
                            <span className="text-muted-foreground">
                                센서와 경량 추론, ROS 2 내비게이션, 실시간 제어와 운용 인터페이스를 하나의 흐름으로 연결합니다.
                                현재는 GPS나 통신이 끊긴 환경에서도 견디는 자율 시스템에 집중하고 있습니다.
                                시뮬레이션과 데이터 파이프라인부터 엣지 하드웨어와 배포 소프트웨어까지 직접 다룹니다.
                            </span>
                        </p>
                    </Block>

                    {/* Location Block */}
                    <Block className="col-span-12 md:col-span-3 flex flex-col items-center gap-3">
                        <FiMapPin className="text-2xl" />
                        <p className="text-center text-sm text-muted-foreground">{portfolioData.personal.location}</p>
                    </Block>

                    {/* Newsletter Block */}
                    <Block className="col-span-12 md:col-span-9" id="newsletter">
                        <p className="mb-3 text-base">새 기술 기록 받아보기</p>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
                        >
                            <input
                                type="email"
                                placeholder="이메일을 입력해 주세요"
                                className="w-full rounded border border-border bg-card px-3 py-1.5 transition-colors focus:border-primary focus:outline-0"
                            />
                            <button
                                type="submit"
                                className="flex items-center justify-center gap-2 whitespace-nowrap rounded bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                            >
                                <FiMail /> 구독하기
                            </button>
                        </form>
                    </Block>
                </motion.div>
            </div>
        </div>
    );
};

type BlockProps = {
    className?: string;
    children: React.ReactNode;
    whileHover?: any;
    id?: string;
};

const Block = ({ className, children, whileHover, id }: BlockProps) => {
    return (
        <motion.div
            id={id}
            variants={{
                initial: { scale: 0.5, y: 50, opacity: 0 },
                animate: { scale: 1, y: 0, opacity: 1 },
            }}
            transition={{
                type: "spring",
                mass: 3,
                stiffness: 400,
                damping: 50,
            }}
            whileHover={whileHover}
            className={`rounded-lg border border-border bg-card p-4 ${className || ""}`}
        >
            {children}
        </motion.div>
    );
};
