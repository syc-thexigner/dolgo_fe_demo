import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

export default function Loading() {
    return (
        <div style={{padding: "16px"}}>
            {/* 아바타 + 텍스트 */}
            <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px"}}>
                <Skeleton circle width={40} height={40}/>
                <Skeleton width={120} height={20}/>
            </div>

            {/* 큰 배너 */}
            <Skeleton height={140} style={{marginBottom: "16px"}}/>

            {/* 리스트 */}
            <div style={{display: "grid", gap: "12px"}}>
                {Array.from({length: 5}).map((_, i) => (
                    <div key={i} style={{display: "flex", alignItems: "center", gap: "12px"}}>
                        <Skeleton circle width={40} height={40}/>
                        <div style={{flex: 1}}>
                            <Skeleton width="60%" height={16}/>
                            <Skeleton width="40%" height={14} style={{marginTop: "6px"}}/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
