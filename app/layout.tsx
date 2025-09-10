import "./globals.css";
import BottomNav from "./components/BottomNav";
import React from "react";
import DebugBtn from "@/app/components/DebugBtn";
import 'react-loading-skeleton/dist/skeleton.css'
import AppHeaderAuto from "./components/AppHeaderAuto";

export const viewport = {
    width: "device-width",
    initialScale: 1,
    userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko">
        <body>
        <div className="stage">
            <div className="canvas">
                <main className="content">
                    <AppHeaderAuto />
                    <div className="min-h-0 flex-1 overflow-auto py-4">
                    {children}
                    </div>
                </main>
                <BottomNav />
                <DebugBtn />
            </div>
        </div>
        </body>
        </html>
    );
}
