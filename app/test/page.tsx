"use client";

import { useState } from "react";
import BottomSheet from "@/app/components/BottomSheet";

export default function TestPage() {
    const [open, setOpen] = useState(false);

    return (
        <div className="p-4">
            {/* 버튼 */}
            <button
                onClick={() => setOpen(true)}
                className="rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-800 p-2"
            >
                <span className="inline-flex items-center gap-1.5">바텀시트 호출</span>
            </button>

            {/* 바텀시트 */}
            <BottomSheet
                open={open}
                onClose={() => setOpen(false)}
            >
                <ul className="space-y-2">
                    <li>
                        <button className="w-full rounded-md px-3 py-2 text-left hover:bg-gray-100">
                            메뉴1
                        </button>
                    </li>
                    <li>
                        <button className="w-full rounded-md px-3 py-2 text-left hover:bg-gray-100">
                            메뉴2
                        </button>
                    </li>
                </ul>
            </BottomSheet>
        </div>
    );
}
