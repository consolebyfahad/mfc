"use client";

import { useMemo, useState } from "react";
import { isSupportEmailConfigured, siteConfig } from "@/lib/site";

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; message: string }
  | { status: "mailto"; mailto: string; message: string }
  | { status: "error"; message: string };

export function DeletionRequestForm() {
  const [contactEmail, setContactEmail] = useState("");
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [notes, setNotes] = useState("");
  const [state, setState] = useState<FormState>({ status: "idle" });

  const mailtoFallback = useMemo(() => {
    if (!isSupportEmailConfigured()) return "";
    const body = [
      "MFC - Dil Wala Burger — data deletion request",
      "",
      `Contact email: ${contactEmail || "(please add your email)"}`,
      username ? `Leaderboard username: ${username}` : "",
      userId ? `User ID (if known): ${userId}` : "",
      "",
      "Please delete my anonymous online account and associated leaderboard data stored on your servers.",
      notes ? `\nAdditional notes:\n${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const subject = "MFC Dil Wala Burger — delete my online data";
    return `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [contactEmail, username, userId, notes]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactEmail.includes("@")) {
      setState({ status: "error", message: "Enter a valid contact email so we can confirm deletion." });
      return;
    }
    setState({ status: "submitting" });
    try {
      const res = await fetch("/api/deletion-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactEmail: contactEmail.trim(),
          username: username.trim(),
          userId: userId.trim(),
          notes: notes.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        mailto?: string;
      };
      if (res.ok && data.ok) {
        setState({
          status: "sent",
          message: data.message ?? "Request received. We will respond by email.",
        });
        return;
      }
      if (res.status === 501 && data.mailto) {
        setState({
          status: "mailto",
          mailto: data.mailto,
          message:
            data.message ??
            "Email delivery is not configured on this site. Use the button below to open your email app and send the request.",
        });
        return;
      }
      setState({
        status: "error",
        message: data.message ?? "Could not send request. Try the email option below.",
      });
    } catch {
      setState({
        status: "error",
        message: "Network error. Use the email button below to contact us directly.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border-2 border-amber-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-amber-900/80">
        We use <strong>anonymous</strong> online accounts for the leaderboard (no password). Submit
        this form to request deletion of server-stored username, scores, and auth records.
      </p>

      <label className="block text-sm font-semibold text-amber-950">
        Your contact email <span className="text-red-600">*</span>
        <input
          type="email"
          required
          autoComplete="email"
          value={contactEmail}
          onChange={(ev) => setContactEmail(ev.target.value)}
          className="mt-1 w-full rounded-xl border-2 border-amber-200 px-3 py-2 font-normal focus:border-amber-500 focus:outline-none"
          placeholder="you@example.com"
        />
      </label>

      <label className="block text-sm font-semibold text-amber-950">
        Leaderboard username (if known)
        <input
          type="text"
          maxLength={32}
          value={username}
          onChange={(ev) => setUsername(ev.target.value)}
          className="mt-1 w-full rounded-xl border-2 border-amber-200 px-3 py-2 font-normal focus:border-amber-500 focus:outline-none"
          placeholder="e.g. mfc_customer1"
        />
      </label>

      <label className="block text-sm font-semibold text-amber-950">
        User ID (optional)
        <input
          type="text"
          maxLength={64}
          value={userId}
          onChange={(ev) => setUserId(ev.target.value)}
          className="mt-1 w-full rounded-xl border-2 border-amber-200 px-3 py-2 font-normal focus:border-amber-500 focus:outline-none"
          placeholder="UUID from support only — usually not shown in the app"
        />
      </label>

      <label className="block text-sm font-semibold text-amber-950">
        Additional notes
        <textarea
          rows={3}
          maxLength={2000}
          value={notes}
          onChange={(ev) => setNotes(ev.target.value)}
          className="mt-1 w-full rounded-xl border-2 border-amber-200 px-3 py-2 font-normal focus:border-amber-500 focus:outline-none"
        />
      </label>

      {state.status === "error" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {state.message}
        </p>
      )}
      {state.status === "sent" && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-900" role="status">
          {state.message}
        </p>
      )}
      {state.status === "mailto" && (
        <div className="space-y-2 rounded-lg bg-amber-50 px-3 py-3 text-sm text-amber-950">
          <p>{state.message}</p>
          <a
            href={state.mailto}
            className="inline-flex rounded-xl bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
          >
            Open email app to send request
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "submitting" || state.status === "sent"}
        className="w-full rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 px-4 py-3 font-bold text-amber-950 shadow disabled:opacity-50"
      >
        {state.status === "submitting" ? "Sending…" : "Submit deletion request"}
      </button>

      {isSupportEmailConfigured() && (
        <p className="text-center text-sm">
          Or email directly:{" "}
          <a href={mailtoFallback} className="font-semibold text-red-700 underline">
            {siteConfig.supportEmail}
          </a>
        </p>
      )}
    </form>
  );
}