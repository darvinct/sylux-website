"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { LogOut, Play, Check, X, Square, RefreshCw, ArrowUpRight, Copy } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { publicSenderName, type RadioRequest } from "@/lib/requests";

export default function AdminPage() {
  const [db, setDb] = useState<ReturnType<typeof createClient> | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [rows, setRows] = useState<RadioRequest[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [obsBusy, setObsBusy] = useState(false);
  const [obsLink, setObsLink] = useState("");
  const [obsNotice, setObsNotice] = useState("");

  const currentUserId = useRef<string | null>(null);
  const reloadSequence = useRef(0);

  useEffect(() => {
    let alive = true;
    try {
      const client = createClient();
      setDb(client);
      function acceptUser(next: User | null) {
        if (!alive) return;
        if (currentUserId.current !== (next?.id ?? null)) {
          setRows([]); setAllowed(false); setObsLink(""); setObsNotice("");
        }
        currentUserId.current = next?.id ?? null;
        setUser(next);
      }
      let authChanged = false;
      void client.auth.getUser().then(({ data }) => {
        if (!authChanged) acceptUser(data.user);
      });
      const { data: subscription } = client.auth.onAuthStateChange((_event, session) => {
        authChanged = true;
        acceptUser(session?.user ?? null);
      });
      return () => { alive = false; subscription.subscription.unsubscribe(); };
    } catch {
      setError("Supabase belum dikonfigurasi.");
    }
  }, []);

  const reload = useCallback(async () => {
    const sequence = ++reloadSequence.current;
    if (!db || !user) { setAllowed(false); setRows([]); return; }
    const { data: isAdmin, error: roleError } = await db.rpc("is_operator", { _uid: user.id });
    if (sequence !== reloadSequence.current || currentUserId.current !== user.id) return;
    if (roleError || !isAdmin) { setAllowed(false); setRows([]); setObsLink(""); setObsNotice(""); return; }
    setAllowed(true);
    const { data, error: fetchError } = await db.from("radio_requests").select("*")
      .order("created_at", { ascending: true }).order("id", { ascending: true });
    if (sequence !== reloadSequence.current || currentUserId.current !== user.id) return;
    if (fetchError) setError(fetchError.message);
    else { setError(""); setRows((data || []) as RadioRequest[]); }
  }, [db, user]);

  useEffect(() => {
    void reload();
    const timer = setInterval(() => { void reload(); }, 5000);
    return () => clearInterval(timer);
  }, [reload]);

  async function login() {
    if (!db) return;
    const { error: loginError } = await db.auth.signInWithOAuth({
      provider: "discord",
      options: { redirectTo: window.location.origin + "/auth/callback?next=/admin" }
    });
    if (loginError) setError(loginError.message);
  }

  async function logout() {
    if (!db) return;
    await db.auth.signOut();
    setUser(null); setAllowed(false); setRows([]); setObsLink(""); setObsNotice("");
  }

  async function copyObsLink() {
    if (!allowed || !user || obsBusy) return;
    const userId = user.id;
    setObsBusy(true); setObsNotice(""); setObsLink("");
    try {
      const response = await fetch("/api/operator/overlay-link", { cache: "no-store" });
      const data = await response.json();
      if (currentUserId.current !== userId) return;
      if (!response.ok) throw new Error(data.error || "URL OBS belum tersedia.");
      if (typeof data.path !== "string") throw new Error("URL OBS belum tersedia.");
      const url = new URL(data.path, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== "/overlay") {
        throw new Error("URL OBS tidak valid.");
      }
      try {
        await navigator.clipboard.writeText(url.href);
        if (currentUserId.current === userId) setObsNotice("URL OBS berhasil disalin. Tempel di Browser Source OBS (1920 × 1080).");
      } catch {
        if (currentUserId.current === userId) {
          setObsLink(url.href);
          setObsNotice("Salin URL di kolom berikut ke Browser Source OBS (1920 × 1080).");
        }
      }
    } catch (err) {
      if (currentUserId.current === userId) setObsNotice(err instanceof Error ? err.message : "URL OBS belum tersedia.");
    } finally {
      setObsBusy(false);
    }
  }

  async function moderate(id: string, status: "approved" | "rejected" | "completed") {
    if (!db || !allowed || busy) return;
    setBusy(true); setError("");
    const { error: updateError } = await db.rpc("moderate_request", { request_id: id, next_status: status });
    setBusy(false);
    if (updateError) setError(updateError.message);
    else void reload();
  }

  async function displayNext() {
    if (!db || !allowed || busy) return;
    setBusy(true); setError("");
    const { error: rpcError } = await db.rpc("display_next_request");
    setBusy(false);
    if (rpcError) setError(rpcError.message);
    else void reload();
  }

  const pending = rows.filter(r => r.status === "pending");
  const approved = rows.filter(r => r.status === "approved");
  const active = rows.find(r => r.status === "now_playing");
  const completed = rows.filter(r => r.status === "completed").length;
  const rejected = rows.filter(r => r.status === "rejected").length;

  return (
    <main className="site-shell">
      <div className="staff-nav">
        <img src="/luxmas.svg" alt="Luxmas"/>
        <a className="tile" href="/request">Request Lagu <ArrowUpRight size={16}/></a>
      </div>
      <section className="admin-intro">
        <div>Sylux Christmas Festival</div><h1>Ruang Operator</h1>
      </section>
      {!user ? <div className="panel gate-panel"><h2>Masuk ke studio</h2><p>Gunakan akun Discord yang terdaftar sebagai operator.</p><button className="primary-button" disabled={!db} onClick={login}>Masuk dengan Discord <ArrowUpRight size={16}/></button></div> :
        !allowed ? <div className="panel gate-panel"><h2>Akses terbatas</h2><p>Akun ini belum didaftarkan sebagai operator. Hubungi admin Sylux untuk meminta akses.</p><button className="secondary-button" onClick={logout}><LogOut size={15}/> Keluar</button><button className="secondary-button" onClick={()=>void reload()}><RefreshCw size={15}/> Cek akses</button></div> :
        <>
          <div className="dashboard-stats">
            <div className="panel stat-panel"><small>TOTAL REQUEST</small><strong>{rows.length}</strong><span>Kiriman masuk</span></div>
            <div className="panel stat-panel"><small>MENUNGGU</small><strong>{pending.length}</strong><span>Belum dicek</span></div>
            <div className="panel stat-panel"><small>ANTREAN</small><strong>{approved.length}</strong><span>Siap tayang</span></div>
            <div className="panel stat-panel"><small>SELESAI</small><strong>{completed}</strong><span>{rejected} ditolak</span></div>
          </div>
          <section className="panel active-panel">
            <div className="panel-heading"><div><div className="eyebrow">SIARAN LUXMAS</div><h2>On Air</h2></div><span className={"status-tag "+(active ? "now_playing" : "pending")}>{active ? "● ON AIR" : "STANDBY"}</span></div>
            {active ? <div className="active-request"><div><h3>{active.song_title}</h3><p>{active.artist} · dari {publicSenderName(active)}</p>{active.dedication_to && <p>Untuk {active.dedication_to}</p>}<blockquote>“{active.message}”</blockquote></div><button className="secondary-button" onClick={()=>void moderate(active.id,"completed")} disabled={busy}><Square size={14}/> Selesai</button></div> :
              <p className="muted">Belum ada pesan yang tayang.</p>}
            <div className="action-row"><button className="primary-button compact" disabled={busy || approved.length===0} onClick={displayNext}><Play size={17}/> Tayangkan berikutnya</button><button className="secondary-button" disabled={obsBusy} onClick={copyObsLink}><Copy size={15}/>{obsBusy ? "Menyiapkan URL…" : "Salin URL OBS"}</button><span className="muted">Pesan sebelumnya otomatis selesai saat tayangan berganti.</span></div>
            {obsNotice && <div role="status" className="helper-note">{obsNotice}</div>}
            {obsLink && <input className="obs-url" aria-label="URL OBS privat" readOnly value={obsLink} onFocus={event => event.currentTarget.select()}/>}
          </section>
          <div className="admin-columns">
            <section className="panel queue-panel"><div className="panel-heading"><div><div className="eyebrow">MODERASI</div><h2>Pesan masuk</h2></div><span className="count-label">{pending.length}</span></div>
              {pending.length === 0 && <p className="muted">Belum ada request baru.</p>}
              {pending.map(r => <div className="queue-entry" key={r.id}><div className="queue-meta"><span>{new Date(r.created_at).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}</span><span>{r.display_name}{r.is_anonymous ? " · ANONIM ON AIR" : ""}</span></div><h3>{r.song_title} <span>— {r.artist}</span></h3>{r.dedication_to && <p className="dedication-to">Untuk {r.dedication_to}</p>}<p className="request-message">{r.message}</p><div className="queue-actions"><button disabled={busy} className="small-button accept" onClick={()=>void moderate(r.id,"approved")}><Check size={15}/> Terima</button><button disabled={busy} className="small-button reject" onClick={()=>void moderate(r.id,"rejected")}><X size={15}/> Tolak</button></div></div>)}
            </section>
            <section className="panel queue-panel"><div className="panel-heading"><div><div className="eyebrow">SIAP TAYANG</div><h2>Antrean siaran</h2></div><span className="count-label">{approved.length}</span></div>
              {approved.length === 0 && <p className="muted">Antrean masih kosong.</p>}
              {approved.map((r,i) => <div className="approved-entry" key={r.id}><span className="queue-number">{String(i+1).padStart(2,"0")}</span><div><strong>{r.song_title}</strong><span>{r.artist} · {publicSenderName(r)}</span></div><span className="status-tag approved">READY</span></div>)}
              <div className="helper-note">Urut dari yang masuk duluan. Untuk surat tanpa lagu, cukup bacakan pesannya.</div>
            </section>
          </div>
        </>
      }
      {error && <div role="alert" className="notice error">{error}</div>}
      <footer className="site-footer">{allowed && user && <button onClick={logout}><LogOut size={15}/> Keluar</button>}<span>LUXMAS · SYLUX</span><button className="text-button" onClick={()=>void reload()}><RefreshCw size={14}/> Muat ulang</button></footer>
    </main>
  );
}

