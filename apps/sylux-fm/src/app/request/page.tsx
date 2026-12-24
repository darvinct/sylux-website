"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { Mail, Music2, ArrowRight, Send, ChevronLeft } from "lucide-react";

const blank = { song_title:"", artist:"", dedication_to:"", message:"", display_name:"", is_anonymous:false };
const fields = {
  song_title: ["Lagu apa yang mau kamu dengar?", "Judul lagu", 120],
  artist: ["Siapa yang nyanyi?", "Penyanyi atau band", 120],
  dedication_to: ["Surat ini buat siapa?", "Nama penerima (boleh kosong)", 64],
  message: ["Apa yang mau Santa bacakan?", "Tulis pesanmu di sini…", 500],
  display_name: ["Nama siapa yang Santa tulis di amplop?", "Nama panggilanmu", 64]
} as const;
type Step = keyof typeof fields | "welcome" | "identity" | "review" | "delivery" | "done";

export default function RequestPage(){
  const [intro,setIntro]=useState(true);
  const [step,setStep]=useState<Step>("welcome");
  const [song,setSong]=useState(true);
  const [draft,setDraft]=useState(blank);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const lock=useRef(false);
  const field=step in fields ? step as keyof typeof fields : null;
  const prompts={
    welcome:"Ho ho ho! Mau request lagu atau titip pesan malam ini?",
    identity:"Mau Santa sebut namamu saat dibacakan?",
    review:"Coba cek dulu, sudah pas semua?",
    delivery:"Sebentar, Santa antar suratmu ke studio dulu!",
    done:"Sudah terkirim! Suratmu masuk antrean operator. Tinggal tunggu giliran, ya!"
  };
  const prompt=field ? fields[field][0] : prompts[step as keyof typeof prompts];
  const [shown,setShown]=useState(0);
  useEffect(()=>{
    const timer=setTimeout(()=>setIntro(false),matchMedia("(prefers-reduced-motion: reduce)").matches?0:4600);
    return ()=>clearTimeout(timer);
  },[]);
  useEffect(()=>{
    if(intro)return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){setShown(prompt.length);return;}
    let n=0;
    const id=setInterval(()=>{setShown(++n);if(n>=prompt.length)clearInterval(id)},23);
    return ()=>clearInterval(id);
  },[prompt,intro]);
  useEffect(()=>{
    if(step!=="delivery")return;
    const timer=setTimeout(()=>{setShown(0);setStep("done")},matchMedia("(prefers-reduced-motion: reduce)").matches?100:4600);
    return ()=>clearTimeout(timer);
  },[step]);
  function go(to:Step){
    setError("");setShown(0);setStep(to);
  }
  const previous:Record<Step,Step>={welcome:"welcome",song_title:"welcome",artist:"song_title",dedication_to:song?"artist":"welcome",message:"dedication_to",identity:"message",display_name:"identity",review:draft.is_anonymous?"identity":"display_name",delivery:"review",done:"welcome"};
  const next:Record<keyof typeof fields,Step>={song_title:"artist",artist:"dedication_to",dedication_to:"message",message:"identity",display_name:"review"};
  async function send(){
    if(lock.current)return;
    lock.current=true;setBusy(true);setError("");
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch("/api/guest-request",{method:"POST",headers:{"Content-Type":"application/json"},signal:controller.signal,
        body:JSON.stringify({...draft, display_name:draft.is_anonymous?"":draft.display_name,
          ...(!song?{song_title:"Surat Natal",artist:"Tanpa lagu"}:{})})});
      if(response.status===429){setError("Tunggu satu menit setelah kiriman terakhir, ya.");return;}
      if(!response.ok || (await response.json()).success!==true){setError("Belum terkirim. Cek isianmu atau coba lagi sebentar.");return;}
      go("delivery");
    }catch{setError("Koneksi terputus. Santa belum bisa memastikan suratmu sampai.")}
    finally{clearTimeout(timeout);lock.current=false;setBusy(false);}
  }
  return <>
    <Script src="/arrival.js" strategy="afterInteractive"/>
    {intro && <div id="opening" className="playing">
      <canvas id="winter" aria-hidden="true"/>
      <div className="introScene"><div className="welcomeTitle"><img src="/luxmas.svg" alt="Luxmas"/></div>
      <div className="greeting">Sylux Christmas Festival</div><div className="ribbon"/></div>
      <button id="skip" onClick={()=>setIntro(false)}>Lewati »</button></div>}
    <main inert={intro} className={"postoffice "+step}>
      <h1 className="sr">Luxmas: Sylux Christmas Festival</h1>
      <div className="cabin" aria-hidden="true">
        <div className="flurries"/>{step==="delivery" && <img className="sleigh" src="/sleigh.svg" alt=""/>}
        <div className="courier"><img className="santa" src="/father.svg" alt=""/>
          <span className="letter"><img src="/heart.svg" alt=""/></span>
        </div>
        <div className="counter"/>
      </div>
      <nav className="station"><img src="/luxmas.svg" alt="Luxmas"/><a href="/admin">Operator ↗</a></nav>
      <section className="speech" aria-label="Percakapan dengan Santa">
        <div className="nametag"><img src="/heart.svg" alt=""/> Santa</div>
        {step!=="welcome" && step!=="delivery" && step!=="done" && <button className="back" disabled={busy} onClick={()=>go(previous[step])}><ChevronLeft size={16}/>Kembali</button>}
        <p aria-live="polite"><span className="sr">{prompt}</span><span aria-hidden="true">{prompt.slice(0,shown)}<span style={{visibility:"hidden"}}>{prompt.slice(shown)}</span></span></p>
        {step==="welcome" && <div className="choices">
          <button onClick={()=>{setSong(true);go("song_title")}}><Music2/>Request Lagu</button>
          <button onClick={()=>{setSong(false);go("dedication_to")}}><Mail/>Titip Pesan</button>
        </div>}
        {field && <form key={field} onSubmit={e=>{e.preventDefault();if(field!=="dedication_to"&&!draft[field].trim())return;go(next[field])}}>
          {field==="message"?<textarea rows={3} aria-label="Pesan Natal" maxLength={500} required placeholder={fields[field][1]} value={draft[field]} onChange={e=>setDraft({...draft,message:e.target.value})}/>:
            <input aria-label={fields[field][1]} required={field!=="dedication_to"} maxLength={fields[field][2]} placeholder={fields[field][1]} value={draft[field]} onChange={e=>setDraft({...draft,[field]:e.target.value})}/>}
          <div className="proceed"><small>{draft[field].length} / {fields[field][2]}</small><button disabled={field!=="dedication_to"&&!draft[field].trim()}>{field==="dedication_to"&&!draft[field].trim()?"Lewati":"Lanjut"} <ArrowRight/></button></div>
        </form>}
        {step==="identity" && <div className="choices">
          <button onClick={()=>{setDraft({...draft,is_anonymous:false});go("display_name")}}>Pakai nama</button>
          <button onClick={()=>{setDraft({...draft,is_anonymous:true});go("review")}}>Anonim</button>
        </div>}
        {step==="review" && <>
          <div className="proof" tabIndex={0}>
            <strong>{draft.is_anonymous?"Anonim":draft.display_name} → {draft.dedication_to.trim()||"Semua Outsider"}</strong>
            {song && <div>♫ {draft.song_title} — {draft.artist}</div>}
            <div>{draft.message}</div>
          </div>
          {error && <div role="alert">{error}</div>}
          <button disabled={busy} onClick={send}><Send/>{busy?"Mengirim…":"Kirim ke Santa"}</button>
        </>}
        {step==="delivery" && <div className="trail" aria-hidden="true">✦　✦　✦</div>}
        {step==="done" && <button onClick={()=>{setDraft(blank);go("welcome")}}>Kirim lagi <ArrowRight/></button>}
      </section>
    </main>
  </>;
}
