export const dynamic = "force-dynamic";
import { appMode } from "@/lib/supabase/config";
import { requireUser } from "@/lib/auth";
import { SessionForm } from "@/components/training/SessionForm";
import { SessionPrototype } from "@/components/training/SessionPrototype";
import { Badge } from "@/components/ui/Badge";
export const metadata = { title: "新增訓練原型" };
export default async function NewSessionPage() {
  if (appMode() === "supabase") {
    await requireUser();
    return <div className="page narrow"><header className="page-header"><h1>建立訓練紀錄</h1><p>僅儲存文字紀錄，記錄你的練習內容與目標。</p></header><SessionForm /></div>;
  } return <div className="page narrow"><header className="page-header"><Badge tone="demo">不可上傳的表單原型</Badge><h1>建立訓練</h1><p>用來驗證欄位與同意文案；不會建立帳號、資料列或儲存影片。</p></header><SessionPrototype /></div>; }
