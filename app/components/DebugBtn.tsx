"use client";

import { useState } from "react";
import { Bug } from "lucide-react";
import {useRouter} from "next/navigation";

export default function DebugBtn() {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const menuItems = [
        {
            id: "test",
            label: "테스트",
            action: () => {
                router.push("/test"); // ✅ /test 페이지로 이동
            },
        },
        {
            id: "log",
            label: "로그 찍기",
            action: () => {
                console.log("로그 액션 실행");
            },
        },
    ];

    return (
        <div
            className="
        absolute left-4
        bottom-[calc(var(--bottom-nav-height)+1rem)]
        flex flex-col items-start gap-2
      "
        >
            {/* 메뉴 */}
            {open && (
                <ul className="flex flex-col-reverse gap-1.5">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <button
                                type="button"
                                className="min-w-[100px] rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-left hover:bg-gray-100 whitespace-nowrap"
                                onClick={() => {
                                    item.action(); // ✅ 액션 실행
                                    setOpen(false);
                                }}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {/* 메인 버튼 */}
            <button
                type="button"
                aria-label="Debug Button"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#358ae3] text-white shadow-sm"
                onClick={() => setOpen((p) => !p)}
            >
                <Bug className="h-5 w-5" aria-hidden />
            </button>
        </div>
    );
}
