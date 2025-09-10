import {Suspense} from "react";
import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

async function FeedContent() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=20", {
        next: {revalidate: 60},
    });
    const posts: { userId: number; id: number; title: string; body: string }[] = await res.json();

    return (
        <ul className="grid gap-3 p-4">
            {posts.map((post) => (
                <li
                    key={post.id}
                    className="rounded-lg border border-gray-200 p-3"
                >
                    <h3 className="text-sm font-medium text-gray-900">{post.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{post.body}</p>
                </li>
            ))}
        </ul>
    );
}

function FeedSkeleton() {
    return (
        <ul className="grid gap-3 p-4">
            {Array.from({length: 5}).map((_, i) => (
                <li
                    key={i}
                    className="rounded-lg border border-gray-200 p-3"
                >
                    <div className="mb-2">
                        <Skeleton height={20} width="50%"/>
                    </div>
                    <Skeleton count={4}/>
                </li>
            ))}
        </ul>
    );
}

export default function TestFeed() {
    return (
        <Suspense fallback={<FeedSkeleton/>}>
            <FeedContent/>
        </Suspense>
    );
}
