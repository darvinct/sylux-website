"use client";

import { useEffect, useRef, useState } from "react";
import { Music2 } from "lucide-react";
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

  const length = item?.message.length ?? 0;
  const sizeClass = length > 380 ? "message-extra-long" : length > 180 ? "message-long" : "";

  return (
    <main className="overlay-stage">
      <audio ref={soundRef} src="/sounds/tuturu-notification.ogg" preload="auto" aria-hidden="true" />
      <div key={item?.updated_at} className={"overlay-card " + (visible ? "overlay-visible" : "")} aria-live="polite">
        <div className="postman">
          <div className="santa-line" key={cue} role="status">{lines[cue]}</div>
          <img src="/father.svg" alt="Santa"/>
        </div>
        <section className="overlay-window overlay-note" aria-label="Luxmas: Sylux Christmas Festival dedication popup">
          <div className="overlay-window-header overlay-pink">
            <div className="overlay-window-title"><span className="overlay-capsule"/><span className="overlay-small-dot"/> <img width="100" src="/luxmas.svg" alt="Luxmas"/></div>
            <div className="overlay-window-dots" aria-hidden="true"><i/><i/><i/></div>
          </div>
          <div className="overlay-content">
            <p className="overlay-station-mark">♫ Luxmas: Sylux Christmas Festival <span>● ON AIR</span></p>
            <p className="overlay-kicker">SANTA BAWA SURAT DARI</p>
            <h1>{item ? publicSenderName(item) : "Outsider"}</h1>
            {item?.dedication_to && <p className="overlay-to">Untuk <strong>{item.dedication_to}</strong></p>}
            <p className={"overlay-message " + sizeClass}>{item?.message}</p>
            {!(item?.song_title==="Surat Natal" && item.artist==="Tanpa lagu") && <div className="overlay-song-inline">
              <div className="overlay-song-inline-icon"><Music2 size={29} strokeWidth={2.5}/></div>
              <div className="overlay-song-inline-text">
                <span className="overlay-song-inline-label">LAGU PILIHAN</span>
                <strong className="overlay-song-title">{item?.song_title}</strong>
                <span className="overlay-artist">{item?.artist}</span>
              </div>
            </div>}
          </div>
          <div className="overlay-window-buttons" aria-hidden="true">
            <span className="overlay-pill overlay-close">CLOSE</span>
            <span className="overlay-pill overlay-okay">OKAY</span>
          </div>
        </section>
        <div className="overlay-sparkle overlay-sparkle-two" aria-hidden="true">✦</div>
      </div>
      {warning && <div className="overlay-warning">{warning}</div>}
    </main>
  );
}
