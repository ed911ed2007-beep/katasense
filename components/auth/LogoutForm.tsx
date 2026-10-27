"use client";
import { useActionState } from "react";
import { logout } from "@/app/actions/auth";
export function LogoutForm() {
  const [state, action, pending] = useActionState(logout, { message: "" });
  return <form action={action}><button className="button button--secondary" disabled={pending}>{pending ? "登出中…" : "登出"}</button><p role="status">{state.message}</p></form>;
}
