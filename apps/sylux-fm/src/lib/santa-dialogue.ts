// Each column is a separate deck. Use every line before reshuffling.
const parts = [
  [
    "Ho ho ho! Khae, Olip, ada surat nih!",
    "Tok tok! Khae, Olip, ini Santa! Ho ho ho!",
    "Khae, Olip! Ho ho ho, coba lihat ini!",
    "Ho ho ho! Giliran kalian, Khae dan Olip!",
    "Paket kilat buat Khae dan Olip! Ho ho ho!",
    "Ho ho ho! Khae dan Olip, siap bacain ini?",
    "Permisi, Khae, Olip! Ho ho ho!",
    "Ho ho ho! Khae, Olip, buka amplopnya yuk!"
  ],
  [
    "Tadi surat ini nyelip di antara kado.",
    "Rusa Santa yang nemuin surat ini!",
    "Hampir aja kebawa sampai Kutub Utara.",
    "Segelnya masih dingin kena salju, lho.",
    "Ini yang tadi dijaga Oyen. Ho ho ho!",
    "Untung amplopnya nggak kena cokelat panas!",
    "Tadi Santa kebut-kebutan sama angin!",
    "Yang ini Santa simpan di saku paling dalam."
  ],
  [
    "Khae, baca pelan-pelan, ya.",
    "Olip, yang ini kamu duluan?",
    "Khae, gantian sama Olip, yuk!",
    "Olip, Santa ikut nyimak dari sini.",
    "Khae, mikrofonnya Santa pinjam nanti, ya!",
    "Olip, jangan lupa nama penerimanya!",
    "Khae, Santa titip salam juga, ya.",
    "Olip, kalau salting boleh jeda dulu."
  ],
  [
    "Ho ho ho! Yang kirim lagi dengerin, nggak?",
    "Ada yang senyum-senyum di VC, nih.",
    "Kalau merasa disapa, dadah dulu dong!",
    "Santa penasaran siapa yang milih lagunya.",
    "Rusa Santa udah siap ikut nyanyi.",
    "Oyen sampai berhenti main salju buat nyimak.",
    "Yang nunggu lagunya, siapin suara, ya!",
    "Kalau lagunya diputar, Santa ikut nyanyi!"
  ],
  [
    "Makasih, Khae dan Olip! Santa lanjut dulu.",
    "Ho ho ho! Sampai ketemu di surat berikutnya!",
    "Santa balik ke kereta dulu, ya!",
    "Olip, Khae, Santa cek kotak surat dulu!",
    "Selamat Natal, Outsider! Ho ho ho!",
    "Dengar loncengnya? Santa pamit dulu!",
    "Santa ambil karung yang satunya dulu, ya!",
    "Makasih udah dengerin! Sampai nanti!"
  ]
];

export function createDialogue(){
  const decks = parts.map(()=>[] as string[]);
  const last = parts.map(()=>"");
  return () => parts.map((part,i)=>{
    const deck=decks[i];
    if(!deck.length){
      deck.push(...part);
      for(let j=deck.length-1;j>0;j--){
        const k=Math.floor(Math.random()*(j+1));
        [deck[j],deck[k]]=[deck[k],deck[j]];
      }
      if(deck[deck.length-1]===last[i]){
        [deck[0],deck[deck.length-1]]=[deck[deck.length-1],deck[0]];
      }
    }
    last[i]=deck.pop()!;
    return last[i];
  });
}
