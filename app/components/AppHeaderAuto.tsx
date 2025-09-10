"use client";

import {usePathname} from "next/navigation";
import Header from "./Header";
import {ArrowLeft, Settings, Bell, Hamburger, Menu} from "lucide-react";
import Link from "next/link";
import BottomSheet from "@/app/components/BottomSheet";
import {useState} from "react";

export default function AppHeaderAuto() {
    const pathname = usePathname() ?? "";
    const [open, setOpen] = useState(false);

    // 라우트 규칙 정의
    if (pathname === "/") {
        return (
            <Header
                title="홈"
                left={<span>T</span>}
                right={<button aria-label="알림"><Bell className="h-6 w-6"/></button>}
            />
        );
    }

    if (pathname.startsWith("/profile")) {
        return (
            <>
                <Header
                    title="프로필"
                    left={
                        <Link href="/" aria-label="뒤로">
                            <ArrowLeft className="h-6 w-6" />
                        </Link>
                    }
                    right={
                        <button aria-label="메뉴" onClick={() => setOpen(true)}>
                            <Menu className="h-6 w-6" />
                        </button>
                    }
                />
                <BottomSheet open={open} onClose={() => setOpen(false)}>
                    <ul className="space-y-2">
                        <li>
                            <button className="w-full rounded-md px-3 py-2 text-left hover:bg-gray-100">
                                설정
                            </button>
                        </li>
                        <li>
                            <button className="w-full rounded-md px-3 py-2 text-left hover:bg-gray-100">
                                로그아웃
                            </button>
                        </li>
                    </ul>
                </BottomSheet>
            </>

        );
    }

    // 기본값
    return (
        <Header
            title="페이지"
            left={<Link href="/" aria-label="뒤로"><ArrowLeft className="h-6 w-6"/></Link>}
        />
    );
}
