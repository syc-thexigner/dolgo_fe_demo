"use client";

import { X } from "lucide-react";
import React, { useRef, useState } from "react";

export default function BottomSheet({
                                        open,
                                        onClose,
                                        children,
                                    }: {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}) {
    const startY = useRef(0);
    const [translateY, setTranslateY] = useState(0);
    const [dragging, setDragging] = useState(false);

    if (!open) return null;

    const onStart = (e: React.TouchEvent) => {
        startY.current = e.touches[0].clientY;
        setDragging(true);
    };
    const onMove = (e: React.TouchEvent) => {
        if (!dragging) return;
        const dy = e.touches[0].clientY - startY.current;
        if (dy > 0) setTranslateY(dy);
    };
    const onEnd = () => {
        setDragging(false);
        if (translateY > 100) onClose();
        else setTranslateY(0);
    };

    return (
        <div className="fixed inset-0 z-100 flex flex-col bg-black/30	">
            <div>
                {children}
            </div>
        </div>
    );
}
