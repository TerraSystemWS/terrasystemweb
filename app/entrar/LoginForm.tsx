"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../portal/actions";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);
  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="next" value={next ?? "/portal"} />
      <div>
        <label htmlFor="email" className="text-sm font-medium">Correio eletrónico</label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email} key={state?.email} className="field mt-1.5" />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">Palavra-passe</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field mt-1.5" />
      </div>
      {state?.error && <p role="alert" className="rounded-lg bg-bad-bg px-3 py-2.5 text-sm text-bad">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-primary justify-center disabled:opacity-60">
        {pending ? "A entrar…" : "Entrar"}
      </button>
    </form>
  );
}
