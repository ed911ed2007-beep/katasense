"use client";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";
export function LoginForm() {
  const [state, action, pending] = useActionState(login, { message: "" });
  return <form action={action} className="prototype-form"><label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required /></label><label>密碼<input name="password" type="password" autoComplete="current-password" maxLength={1024} required /></label><button className="button" disabled={pending}>{pending ? "登入中…" : "登入"}</button><p role="status" aria-live="polite">{state.message}</p></form>;
}
