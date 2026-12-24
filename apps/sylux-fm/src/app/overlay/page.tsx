"use client";

import { useEffect, useRef, useState } from "react";
import Santa from "../Santa";
import type { OverlayRequest } from "@/lib/requests";
import { publicSenderName } from "@/lib/requests";
import { createPopup } from "@/lib/popup";
import { createDialogue } from "@/lib/santa-dialogue";
import { POPUP_DURATION_MS, OVERLAY_POLL_MS, parseOverlayPayload } from "@/lib/overlay";
import { overlayErrorMessage } from "@/lib/overlay-errors";

const example: OverlayRequest = {
  id: "preview", display_name: "Mellie", is_anonymous: false,
  song_title: "Those Eyes", artist: "New West",
  dedication_to: "Outsider",
  message: "Makasih udah nemenin aku tiap malam di VC. Selamat Natal, ya!",
  updated_at: new Date().toISOString()
};

export default function OverlayPage() {
  const [item, setItem] = useState<OverlayRequest | null>(null);
  const [visible, setVisible] = useState(false);
  const [warning, setWarning] = useState("");
  const [lines,setLines]=useState<string[]>([]);
  const [cue,setCue]=useState(0);
  const [previewMode,setPreviewMode]=useState<"live"|"demo"|"phone">("live");
  const paper=useRef<HTMLDivElement>(null);
  const soundRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("preview");
    const key = params.get("key");
    let alive = true;
    // Only ring when a new popup becomes visible (not on each 2.5s poll).
    const playNotification = () => {
      const audio = soundRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
      void audio.play().catch(() => {
        // Regular browsers can block autoplay; OBS Browser Source allows source audio.
        console.warn("Luxmas: Sylux Christmas Festival: notification audio blocked by browser autoplay policy.");
      });
    };
    const draw=createDialogue();
    const popup = createPopup(request=>{
      setItem(request);
      setCue(0);
      setLines(draw());
    }, setVisible, undefined, undefined, playNotification);
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (preview === "1" || preview === "anonymous") {
      setPreviewMode(params.get("portrait")==="1"?"phone":"demo");
      popup.display({ ...example, is_anonymous: preview === "anonymous" });
      return () => { alive = false; popup.clear(); soundRef.current?.pause(); };
    }
    if (!key) {
      setWarning("Add ?key=YOUR_OVERLAY_VIEW_KEY to the OBS browser source URL.");
      return;
    }

    async function poll() {
      let failureMessage = overlayErrorMessage(0);
      try {
        const response = await fetch("/api/overlay", {
          headers: { "x-overlay-key": key! }, cache: "no-store",
          referrerPolicy: "no-referrer", signal: controller.signal
        });
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          failureMessage = overlayErrorMessage(response.status, body?.code);
          throw new Error("Overlay unavailable");
        }
        const active = parseOverlayPayload(await response.json());
        if (alive) { setWarning(""); popup.display(active); }
      } catch {
        if (alive) { popup.clear(); setWarning(failureMessage); }
      } finally {
        if (alive) timer = setTimeout(() => { void poll(); }, OVERLAY_POLL_MS);
      }
    }
    void poll();
    return () => { alive = false; clearTimeout(timer); controller.abort(); popup.clear(); };
  }, []);

  useEffect(()=>{
    if(!visible || !lines.length)return;
    const timers=lines.slice(1).map((_,i)=>setTimeout(()=>setCue(i+1),
      (i+1)*POPUP_DURATION_MS/lines.length));
    return ()=>timers.forEach(t=>clearTimeout(t));
  },[visible,lines]);

  // Long letters can exceed a short OBS source. Pan once, with reading time at either end.
  useEffect(()=>{
    const el=paper.current;
    if(!el || !visible)return;
    el.scrollTop=0;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let frame=0;
    const start=performance.now()+4200;
    const pan=(now:number)=>{
      const progress=Math.max(0, Math.min(1,(now-start)/(POPUP_DURATION_MS-9000)));
      const distance=el.scrollHeight-el.clientHeight;
      if(distance>0)el.scrollTop=progress*distance;
      if(progress<1 && distance>0)frame=requestAnimationFrame(pan);
    };
    const timer=setTimeout(()=>{frame=requestAnimationFrame(pan)},4100);
    return ()=>{clearTimeout(timer);cancelAnimationFrame(frame)};
  },[item,visible]);

  const length=(item?.message.length??0)+(item?.display_name.length??0)+(item?.dedication_to?.length??0);
  const sizeClass=length>350?"message-extra-long":length>175?"message-long":"";
  const hasSong=item && !(item.song_title==="Surat Natal" && item.artist==="Tanpa lagu");
  return (
    <main className={"overlay-stage "+previewMode}>
      <audio ref={soundRef} src="/sounds/tuturu-notification.ogg" preload="auto" aria-hidden="true" />
      <div className="mail-scene">
        <div key={item?.updated_at} className={"overlay-card " + (visible ? "overlay-visible" : "")} aria-live="polite" aria-hidden={!visible}>
          <div className="postman">
            <div className="santa-line" key={cue} role="status">{lines[cue]}</div>
            <Santa/>
          </div>
          <section className="overlay-window" aria-label="Surat Natal Luxmas">
            <div className="overlay-content" ref={paper}>
              <div className="letterhead">
                <div><img src="/luxmas.svg" alt="Luxmas"/><span>Sylux Christmas Festival</span></div>
                <div className="postage" aria-hidden="true">
                  <svg viewBox="0 0 70 34" fill="none" stroke="currentColor" strokeWidth="2">
                    {[6,14,22].map(y=><path key={y} d={`M1 ${y} q9 -6 18 0t18 0t18 0t14 0`}/>)}
                  </svg>
                  <i><img src="/heart.svg" alt=""/></i>
                </div>
              </div>
              <div className="correspondents">
                <div><span>Dari</span><h1>{item ? publicSenderName(item) : "Outsider"}</h1></div>
                <div><span>Untuk</span><strong className="overlay-to">{item?.dedication_to||"Semua Outsider"}</strong></div>
              </div>
              <p className={"overlay-message "+sizeClass}>{item?.message}</p>
              {hasSong && <div className="record">
                <div className="vinyl" aria-hidden="true"/>
                <div><strong className="overlay-song-title">{item.song_title}</strong><span>{item.artist}</span></div>
                <div className="meter" aria-hidden="true">{[12,24,36,18,32,44,26,12,26,18,8].map((h,i)=><i key={i} style={{height:h+"%",animationDelay:(-i*.27)+"s"}}/>)}</div>
              </div>}
            </div>
          </section>
        </div>
      </div>
      {!visible && item && previewMode!=="live" && <button className="again" onClick={()=>window.location.reload()}>Putar ulang preview</button>}
      {warning && <div className="overlay-warning">{warning}</div>}
    </main>
  );
}
