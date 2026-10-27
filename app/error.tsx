"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="error-state"><p className="eyebrow">ERROR</p><h1>畫面暫時無法顯示</h1><p>請重新載入畫面；若剛才曾儲存紀錄，請先至儀表板確認結果。</p><button className="button" onClick={reset}>重新載入</button></div>}
