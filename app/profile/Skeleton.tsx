"use client";

export default function ProfileSkeletonPage() {
    return (
        <div className="animate-pulse space-y-8">
        {/* 상단 프로필 카드 */}
        <section>
        <div className="flex items-start gap-3">
        <div className="h-18 w-18 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-2">
        <div className="h-4 w-32 rounded bg-gray-200" />
        <div className="h-3 w-40 rounded bg-gray-200" />
        <div className="h-3 w-28 rounded bg-gray-200" />
            </div>
            </div>

    {/* 통계 탭 */}
    <div className="mt-4 flex gap-2 rounded-2xl border border-gray-200 p-4 shadow">
        {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <div className="h-6 w-6 rounded bg-gray-200" />
            <div className="h-4 w-14 rounded bg-gray-200" />
            <div className="h-3 w-12 rounded bg-gray-200" />
                </div>
))}
    </div>

    {/* 액션 버튼 */}
    <div className="mt-3 grid grid-cols-2 gap-2">
    <div className="h-9 rounded-xl bg-gray-200" />
    <div className="h-9 rounded-xl bg-gray-200" />
        </div>
        </section>

    {/* 누적 기부금 섹션 */}
    <section>
        <div className="mb-4 space-y-2">
    <div className="h-3 w-16 rounded bg-gray-200" />
    <div className="h-6 w-32 rounded bg-gray-200" />
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
    <div className="grid grid-cols-2 gap-4">
    <div className="h-14 rounded-xl bg-gray-200" />
    <div className="h-14 rounded-xl bg-gray-200" />
        </div>
        <div className="mt-3 h-8 rounded-xl bg-gray-200" />
        </div>
        </section>

    {/* 나의 기부재단 카드 */}
    <section>
        <div className="flex items-center gap-3">
    <div className="h-24 w-24 rounded-xl bg-gray-200" />
    <div className="flex-1 space-y-2">
    <div className="h-4 w-32 rounded bg-gray-200" />
    <div className="h-3 w-24 rounded bg-gray-200" />
    <div className="h-4 w-20 rounded-full bg-gray-200" />
        </div>
        </div>
        <div className="mt-3 h-9 w-full rounded-xl bg-gray-200" />
        </section>

    {/* 기부내역 섹션 */}
    <section>
        <div className="mb-2 flex items-center justify-between">
    <div className="h-4 w-20 rounded bg-gray-200" />
    <div className="h-3 w-12 rounded bg-gray-200" />
        </div>
        <ul className="divide-y divide-gray-200">
        {Array.from({ length: 2 }).map((_, i) => (
                <li key={i} className="flex gap-3 py-3">
            <div className="h-14 w-14 rounded-md bg-gray-200" />
            <div className="flex-1 space-y-2">
            <div className="h-4 w-32 rounded bg-gray-200" />
            <div className="h-4 w-20 rounded bg-gray-200" />
                </div>
                <div className="h-6 w-16 rounded bg-gray-200" />
                </li>
))}
    </ul>
    </section>

    {/* 댓글 섹션 */}
    <section>
        <div className="mb-2 flex items-center justify-between">
    <div className="h-4 w-20 rounded bg-gray-200" />
    <div className="h-3 w-12 rounded bg-gray-200" />
        </div>
        <ul className="divide-y divide-gray-200">
        {Array.from({ length: 2 }).map((_, i) => (
                <li key={i} className="py-3">
            <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-gray-200" />
            <div className="h-4 w-40 rounded bg-gray-200" />
            <div className="h-3 w-24 rounded bg-gray-200" />
                </div>
                </li>
))}
    </ul>
    </section>
    </div>
);
}
