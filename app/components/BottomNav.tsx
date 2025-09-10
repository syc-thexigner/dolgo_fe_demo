"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {Home, Heart, User, Layout, HeartHandshake} from "lucide-react";

const items = [
    {href: "/", label: "홈", Icon: Home},
    {href: "/search", label: "모금함", Icon: Layout},
    {href: "/donation", label: "바로기부", Icon: Heart},
    {href: "/service", label: "봉사", Icon: HeartHandshake},
    {href: "/profile", label: "프로필", Icon: User},
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav aria-label="Bottom Navigation" className="sticky bottom-0 h-[var(--bottom-nav-height)] border-t border-gray-200 bg-white/90 backdrop-blur pb-[env(safe-area-inset-bottom)]">
            <ul className="flex h-full items-center justify-between px-3">
                {items.map(({href, label, Icon}) => {
                    const active = pathname === href || pathname?.startsWith(href + "/");
                    const color = active ? "text-[#358ae3]" : "text-[#a4a4a4]";

                    return (
                        <li key={href} className="flex-1">
                            <Link
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className=" flex flex-col items-center justify-center gap-1 text-xs leading-none">
                                <Icon aria-hidden className={`h-6 w-6 ${color}`}/>
                                <span className={`select-none ${color}`}>
                                  {label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
