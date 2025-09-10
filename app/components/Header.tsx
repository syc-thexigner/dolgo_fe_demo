"use client";

import type {ReactNode} from "react";

type HeaderProps = {
    title?: string;
    left?: ReactNode;   // 페이지별 좌측 버튼
    right?: ReactNode;  // 페이지별 우측 버튼
};

export default function Header({title, left, right}: HeaderProps) {
    return (
        <header className="sticky top-0 z-50 h-[64px] border-b border-gray-200 bg-white/95 backdrop-blur shrink-0">
            <div className="flex h-full flex-row items-center px-4">
                {/* Left (1) */}
                <div className="flex flex-1 justify-start">
                    {left ?? <span className="invisible block h-6 w-6"/>}
                </div>

                {/* Center (2) — 긴 타이틀 말줄임 위해 min-w-0 필수 */}
                <div className="flex flex-[2] justify-center min-w-0">
                    <h1 className="truncate text-center text-sm font-semibold text-gray-900">
                        {title ?? ""}
                    </h1>
                </div>

                {/* Right (1) */}
                <div className="flex flex-1 justify-end">
                    {right ?? <span className="invisible block h-6 w-6"/>}
                </div>
            </div>
        </header>
    );
}
