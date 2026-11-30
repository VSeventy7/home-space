import type { CSSProperties } from "react";
import { authConfigured, getOwner } from "@/lib/auth";
import { signInWithGoogle, signOut } from "./actions";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const owner = await getOwner();
  const { error } = await searchParams;
  const configured = authConfigured();
  const message = !configured
    ? "Sign-in is being configured. Please try again shortly."
    : error === "denied"
      ? "This Google account is not allowed. Choose the owner's Google account."
      : error
        ? "Sign-in couldn't be completed. Please try again."
        : null;

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <p style={styles.brand}>HOME SPACE</p>
        <h1 style={styles.title}>Make room for ideas.</h1>
        <p style={styles.copy}>Sign in with the owner&apos;s Google account to open the planner. Other accounts are denied.</p>
        <form action={owner ? signOut : signInWithGoogle}>
          <button type="submit" disabled={!owner && !configured} style={styles.button}>
            {owner ? "Sign out" : "Continue with Google"}
          </button>
        </form>
        {message && <p role="status" style={styles.status}>{message}</p>}
      </div>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  main: { minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" },
  card: { width: "100%", maxWidth: "380px" },
  brand: { fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 40px" },
  title: { fontSize: "30px", lineHeight: 1.15, margin: "0 0 12px" },
  copy: { fontSize: "14px", lineHeight: 1.6, opacity: 0.7, margin: "0 0 28px" },
  button: { width: "100%", minHeight: "48px", cursor: "pointer", borderRadius: "8px", border: "1px solid currentColor", background: "transparent", color: "inherit", fontSize: "14px", fontWeight: 600 },
  status: { fontSize: "13px", lineHeight: 1.5, opacity: 0.7, marginTop: "16px" },
};
