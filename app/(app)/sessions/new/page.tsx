import { SessionPrototype } from "@/components/training/SessionPrototype";
import { Badge } from "@/components/ui/Badge";
export const metadata = { title: "新增訓練原型" };
export default function NewSessionPage() { return <div className="page narrow"><header className="page-header"><Badge tone="demo">不可上傳的表單原型</Badge><h1>建立訓練</h1><p>用來驗證欄位與同意文案；不會建立帳號、資料列或儲存影片。</p></header><SessionPrototype /></div>; }
