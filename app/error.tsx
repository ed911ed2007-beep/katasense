"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="error-state"><p className="eyebrow">ERROR</p><h1>畫面暫時無法顯示</h1><p>沒有任何資料被上傳。你可以安全地再試一次。</p><button className="button" onClick={reset}>重新載入</button></div>}
