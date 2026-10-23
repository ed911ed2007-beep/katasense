"use client";
import { useState, type FormEvent } from "react";
export function SessionPrototype() {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setMessage("表單檢查完成。這是本機原型，未儲存資料或上傳影片。"); }
  return <form className="prototype-form" onSubmit={submit}><label>Kata 名稱<input name="kata" required maxLength={100} placeholder="目前不連接官方目錄" /></label><label>訓練日期<input name="date" type="date" required /></label><label>拍攝角度<select name="angle" defaultValue="front"><option value="front">正面</option><option value="side">側面</option><option value="other">其他</option></select></label><div className="consent-box"><h2>影片處理同意（尚未啟用）</h2><p>保留期限、未成年人程序與撤銷方式尚待核准。本次勾選僅示範介面，不構成影片處理授權。</p><label className="prototype-consent"><input type="checkbox" name="consent" required />我了解這是無上傳、無儲存的本機原型。</label></div><button className="button" type="submit">檢查示範表單</button><p role="status">{message}</p><button className="button" type="button" disabled>影片上傳尚未開放</button></form>;
}
