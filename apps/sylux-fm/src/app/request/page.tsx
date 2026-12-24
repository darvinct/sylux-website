"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { ArrowUpRight, Send } from "lucide-react";

const initialForm = { display_name: "", song_title: "", artist: "", dedication_to: "", message: "", is_anonymous: false };

export default function RequestPage() {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const modal = useRef<HTMLDialogElement>(null);
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setIntro(false), reduced ? 0 : 5000);
    return () => clearTimeout(timer);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/guest-request", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Request belum terkirim. Coba lagi, ya.");
      setNotice("Request berhasil masuk ke antrean. Tunggu persetujuan operator.");
      setForm(initialForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit request.");
    } finally { setBusy(false); }
  }

  return (
    <>
      <Script src="/festival.js" strategy="afterInteractive"/>
      {intro && <div id="opening" className="playing" aria-label="Selamat Natal dari SYLUX">
        <canvas id="winter" aria-hidden="true"/>
        <div className="introScene">
          <div className="signature"><img src="/brand.svg" alt="Sylux"/></div>
          <div className="welcomeTitle"><img src="/luxmas.svg" alt="Luxmas"/></div>
          <div className="greeting">Selamat Natal, Outsider!</div>
          <div className="ribbon"/>
        </div>
        <button id="skip" onClick={()=>setIntro(false)}>Lewati »</button>
      </div>}
      <main className="festival" inert={intro}>
        <div id="viewport"><section id="world" aria-label="Desa Natal">
          <img id="scene" src="/village.webp" alt="Pohon Natal di tengah desa Sylux"/>
          <div id="shine"/><div id="lights"/>
          <div id="villagers"><canvas id="square" width="1671" height="751" aria-hidden="true"/></div>
        </section></div>
        <div id="snow" aria-hidden="true"/><span id="giggled" className="sr" aria-live="polite"/>
        <header>
          <div className="logo"><img src="/heart.svg" alt=""/><img className="brand" src="/brand.svg" alt="Sylux"/></div>
          <nav><a className="tile" href="/admin">Operator <ArrowUpRight size={16}/></a></nav>
        </header>
        <div className="hero">
          <h1 aria-label="Luxmas: Sylux Christmas Festival"><img src="/luxmas.svg" alt="Luxmas"/></h1>
          <p>Sylux Christmas Festival</p>
        </div>
        <div className="actions">
          <button id="write" className="red" onClick={()=>modal.current?.showModal()}>
            <svg viewBox="0 0 20 20"><path fill="#602137" d="M1 5h2V3h14v2h2v12H1Z"/><path fill="#ffefc8" d="M2 5h16v10H2z"/><path fill="#d99e79" d="M2 6h2v1h2v1h2v1h4V8h2V7h2V6h2v2h-2v1h-2v1h-2v1H8v-1H6V9H4V8H2z"/><path fill="#ef334c" d="M7 8h2v1h2V8h2v4h-1v1h-1v1H9v-1H8v-1H7z"/></svg><img src="/request.svg" alt="Request Lagu"/>
          </button>
          <a id="browse" href="https://sylux-pohon-harapan.vercel.app/">Ke Wishmas Tree »</a>
        </div>
        <dialog ref={modal} id="modal" aria-labelledby="request-title">
          <button id="close" aria-label="Tutup" onClick={()=>modal.current?.close()}>×</button>
          <h2 id="request-title">Request Lagu</h2>
          <p className="hint">Kirim lagu buat siapa malam ini? Host akan bacain pesanmu kalau kebagian waktu siaran.</p>
          <form onSubmit={submit}>
            <fieldset className="identity-choice">
              <legend>Saat dibacakan</legend>
              <div className="identity-options">
                <label className={"identity-option " + (!form.is_anonymous ? "identity-selected" : "")}>
                  <input type="radio" name="sender-visibility" checked={!form.is_anonymous} onChange={() => setForm({ ...form, is_anonymous: false })}/>
                  <span><strong>Pakai nama</strong><small>Nama kamu disebut</small></span>
                </label>
                <label className={"identity-option " + (form.is_anonymous ? "identity-selected" : "")}>
                  <input type="radio" name="sender-visibility" checked={form.is_anonymous} onChange={() => setForm({ ...form, is_anonymous: true })}/>
                  <span><strong>Anonim</strong><small>Nama disembunyikan</small></span>
                </label>
              </div>
            </fieldset>
            {!form.is_anonymous && <label>Nama kamu <span>*</span>
              <input required maxLength={64} value={form.display_name} onChange={e => setForm({ ...form, display_name: e.target.value })} placeholder="Nama panggilan"/>
            </label>}
            <div className="field-row">
              <label>Judul lagu <span>*</span><input required maxLength={120} value={form.song_title} onChange={e => setForm({ ...form, song_title:e.target.value })} placeholder="Last Christmas"/></label>
              <label>Penyanyi <span>*</span><input required maxLength={120} value={form.artist} onChange={e => setForm({ ...form, artist:e.target.value })} placeholder="Wham!"/></label>
            </div>
            <label>Untuk <small>(opsional)</small><input maxLength={64} value={form.dedication_to} onChange={e => setForm({ ...form, dedication_to:e.target.value })} placeholder="Nama atau panggilan"/></label>
            <label>Pesan Natal <span>*</span><textarea required maxLength={500} rows={3} value={form.message} onChange={e => setForm({ ...form, message:e.target.value })} placeholder="Makasih udah nemenin aku tahun ini…"/></label>
            <div className="form-bottom"><span>{form.message.length} / 500 karakter</span><span>Tanpa login Discord</span></div>
            <button className="red" type="submit" disabled={busy}><Send size={17}/>{busy ? "Mengirim…" : "Kirim request"}<ArrowUpRight size={17}/></button>
          </form>
          {notice && <div role="status" className="notice success">{notice}</div>}
          {error && <div role="alert" className="notice error">{error}</div>}
        </dialog>
      </main>
    </>
  );
}
