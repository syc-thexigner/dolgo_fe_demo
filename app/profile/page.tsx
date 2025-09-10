"use client";

import {Link as LinkIcon, Calendar, Wallet, Heart, Edit3, Share2, FileText, ChevronRight} from "lucide-react";
import Link from "next/link";
import ProfileSkeletonPage from "@/app/profile/Skeleton";
import {Suspense, useEffect, useState} from "react";

export default function Page() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 2000); // 2초 후 해제
        return () => clearTimeout(t);
    }, []);

    if (loading) return <ProfileSkeletonPage />;

    return (
        <Suspense fallback={<ProfileSkeletonPage/>}>
        <div>
            {/* 상단 프로필 카드 */}
            <section className="mb-8">
                <div className="flex items-start gap-3">
                    <div className="grid h-18 w-18 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-400">
                        {/* 아바타 */}
                        <span className="text-sm">IMG</span>
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-gray-900">
                            돌고관리자조세영
                        </p>
                        <p className="truncate text-sm text-gray-500">렛미인트로듀스마이셀프</p>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-blue-600">
                            <LinkIcon className="h-3.5 w-3.5"/>
                            <Link href="https://google.com" target="_blank"
                                  className="truncate">https://google.com</Link>
                        </div>
                    </div>
                </div>

                {/* 통계 탭 */}
                <div
                    className="mt-4 flex gap-2 border border-gray-200 rounded-2xl p-4 shadow-[0_0_22px_0_rgba(116,162,211,0.2)]">
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <Calendar className="h-6 w-6 text-blue-600"/>
                        <div className="text-center">
                            <div>
                                <span className="text-lg font-bold">1,109</span>
                                <span className="text-sm">시간</span>
                            </div>
                        </div>
                        <div className="text-xs text-[#717171]">함께한 시간</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <Wallet className="h-6 w-6 text-blue-600"/>
                        <div className="text-center">
                            <div>
                                <span className="text-lg font-bold">14</span>
                                <span className="text-sm">만원</span>
                            </div>
                        </div>
                        <div className="text-xs text-[#717171]">누적 기부금</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <Heart className="h-6 w-6 text-blue-600"/>
                        <div className="text-center">
                            <div>
                                <span className="text-lg font-bold">12</span>
                                <span className="text-sm">회</span>
                            </div>
                        </div>
                        <div className="text-xs text-[#717171]">기부 횟수</div>
                    </div>
                </div>


                {/* 액션 버튼 */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                        className="rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-800 p-2">
                        <span className="inline-flex items-center gap-1.5">
                          <Edit3 className="h-4 w-4"/> 프로필 수정
                        </span>
                    </button>
                    <button
                        className="rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-800 p-2">
                        <span className="inline-flex items-center gap-1.5">
                          <Share2 className="h-4 w-4"/> 프로필 공유
                        </span>
                    </button>
                </div>
            </section>

            {/* 누적 기부금 섹션 */}
            <section className="my-8">
                <div className="mb-4">
                    <p className="text-[#717171]">누적 기부금</p>
                    <p>
                        <span className="text-3xl font-bold">142,200</span>
                        <span className="ml-0.5 text-base font-semibold">원</span>
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="rounded-xl bg-blue-50 p-3">
                            <p className="text-[11px] text-gray-500">직접 기부</p>
                            <p className="mt-1 text-base font-semibold text-gray-900">142,000원</p>
                        </div>
                        <div className="rounded-xl bg-amber-50 p-3">
                            <p className="text-[11px] text-gray-500">참여 기부</p>
                            <p className="mt-1 text-base font-semibold text-gray-900">200원</p>
                        </div>
                    </div>

                    <button
                        className="mt-3 flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">
                        <span className="inline-flex items-center gap-2 text-gray-800">
                          <FileText className="h-4 w-4 text-gray-500"/>
                          기부금 영수증 신청완료
                        </span>
                        <span className="inline-flex items-center gap-1 text-gray-500">
                          변경 <ChevronRight className="h-4 w-4"/>
                        </span>
                    </button>
                </div>
            </section>

            {/* 나의 기부재단 카드 */}
            <section className="my-8">
                <div className="flex items-center justify-between py-3">
                    <h3 className="text-sm font-semibold text-gray-900">
                        기부재단
                    </h3>
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <div className="grid h-24 w-24 place-items-center rounded-xl bg-gray-100 text-gray-400">로고</div>
                    <div className="min-w-0">

                        <p className="text-md">기부재단이<br/> 새로 만들어졌어요</p>
                        <span
                            className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-sm font-medium text-blue-700">
                          분야설정 완료
                        </span>
                    </div>
                </div>

                {/* 이어서 작성하기 */}
                <button
                    className="w-full rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-800 p-2">
                        <span className="inline-flex items-center gap-1.5">
                          <Edit3 className="h-4 w-4" /> 이어서 작성하기
                        </span>
                </button>
            </section>

            <section className="my-8">
                <div className="flex items-center justify-between py-3">
                    <h3 className="text-sm font-semibold text-gray-900">
                        기부내역 <span className="text-blue-600">123</span>
                    </h3>
                    <Link href="#" className="text-xs text-gray-500">전체보기</Link>
                </div>

                <ul className="divide-y divide-gray-200">
                    <li className=" py-3">
                        <div className="flex gap-3">
                            {/* 썸네일 */}
                            <div className="relative h-14 w-14 overflow-hidden rounded-md bg-gray-100">
                                <div className="grid h-full w-full place-items-center text-[10px] text-gray-400">IMG
                                </div>
                            </div>

                            {/* 본문 */}
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900">기부재단</p>
                                <p className="mt-2 text-lg font-extrabold tracking-tight text-gray-900">
                                    123,456 <span className="text-sm font-semibold">원</span>
                                </p>
                            </div>

                            {/* 영수증 */}
                            <Link
                                href="#"
                                className="flex shrink-0 items-center self-center rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-700"
                            >
                                기부증서 받기 <ChevronRight className="ml-0.5 h-4 w-4 text-gray-400"/>
                            </Link>
                        </div>
                    </li>
                </ul>
            </section>

            <section className="my-8">
                <div className="flex items-center justify-between py-3">
                    <h3 className="text-sm font-semibold text-gray-900">
                        댓글 <span className="text-blue-600">123,456</span>
                    </h3>
                    <Link href="#" className="text-xs text-gray-500">전체보기</Link>
                </div>

                <ul className="divide-y divide-gray-200">
                    <li className="py-3">
                        <Link href="#" className="block">
                            <p className="text-[12px] text-gray-500 truncate">기부재단</p>
                            <p className="mt-1 text-sm font-semibold text-gray-900">아리가또</p>

                            <div className="mt-1 flex items-center justify-between">
                                <p className="text-[12px] text-gray-500">
                                    123,456원 <span className="mx-1">·</span>원
                                </p>
                                <ChevronRight className="h-4 w-4 text-gray-400"/>
                            </div>
                        </Link>
                    </li>
                </ul>
            </section>
        </div>
        </Suspense>
    );
}