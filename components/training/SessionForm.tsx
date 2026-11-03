"use client";
import { useActionState, useState } from "react";
import { createSession } from "@/app/actions/training";

export function SessionForm() {
  const [state, action, pending] = useActionState(createSession, { message: "" });
  // Returned validation/save errors also complete the action and reset uncontrolled fields.
  // Keep this page's input available for correction and retry until success redirects away.
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  return <form action={action} className="prototype-form">
    <label>訓練名稱<input name="title" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} required placeholder="例如：平安初段步法練習" /></label>
    <label>訓練日期<input name="date" value={date} onChange={event => setDate(event.target.value)} type="date" required /></label>
    <label>練習筆記<textarea name="notes" value={notes} onChange={event => setNotes(event.target.value)} rows={6} maxLength={4000} placeholder="記錄本次練習重點與下次目標" /></label>
    <button className="button" disabled={pending}>{pending ? "儲存中…" : "儲存訓練紀錄"}</button>
    <p role="status">{state.message}</p>
  </form>;
}
