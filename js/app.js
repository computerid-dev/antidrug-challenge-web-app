"use strict";
const app=document.getElementById("app");
const store={
  read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast("Penyimpanan perangkat penuh atau diblokir")}}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const levelOf=p=>Math.floor(p/100)+1;
firebase.initializeApp(FIREBASE_CONFIG);
const db=firebase.firestore();
const cache={user:null};
const me=()=>cache.user;
function update(fn){
  const u=cache.user;if(!u)return;
  const before=u.points;fn(u);
  const jobs=[db.collection("users").doc(u.name).update({points:u.points,done:u.done,badges:u.badges,read:u.read,day:u.day})];
  if(u.points!==before)jobs.push(db.collection("leaderboard").doc(u.name).update({points:u.points}));
  Promise.all(jobs).catch(()=>toast("Gagal menyimpan ke server, periksa koneksi"));
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200)}
async function hash(t){if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}return btoa(unescape(encodeURIComponent(t)))}
const POSES=["stop","semangat","senang","berpikir","sedih","menang"];
const pose=(av,name,cls="char")=>{const i=POSES.indexOf(name);return `<div class="sprite ${cls}" style="background-image:url(assets/img/${av}.png);background-position:${(i%3)*50}% ${Math.floor(i/3)*100}%" aria-hidden="true"></div>`};

/* Progres harian dan lencana */
function daily(u){if(!u.day||u.day.date!==today())u.day={date:today(),read:0,stages:0,correct:0,claimed:[]};return u.day}
function grant(u,pts,why){u.points+=pts;toast(`+${pts} poin: ${why}`)}
function checkMissions(u){
  const d=daily(u);
  MISI.forEach(m=>{if(d[m.key]>=m.need&&!d.claimed.includes(m.id)){d.claimed.push(m.id);grant(u,m.pts,"misi selesai")}});
  if(d.claimed.length===MISI.length)award(u,"rajin");
}
function award(u,id){if(!u.badges.includes(id)){u.badges.push(id);const b=BADGES.find(x=>x.id===id);toast(`Badge baru: ${b.n}`)}}

/* Navigasi */
const state={view:"splash",stage:null,i:0,ok:0,locked:false};
function go(view,extra={}){Object.assign(state,{view},extra);render()}
function nav(active){
  const t=[["home","Beranda"],["misi","Misi"],["materi","Materi"],["rank","Peringkat"],["profil","Profil"]];
  return `<nav class="nav">${t.map(([v,l])=>`<button class="tab ${v===active?"on":""}" data-go="${v}">${l}</button>`).join("")}</nav>`;
}
function topBar(title,back="home"){return `<header class="topbar"><button class="back" data-go="${back}" aria-label="Kembali">&#8592;</button><h2>${title}</h2></header>`}

const views={
splash(){
  setTimeout(async()=>{
    if(state.view!=="splash")return;
    const n=store.read("adc_session",null);
    if(n){try{const d=await db.collection("users").doc(n).get();if(d.exists){cache.user=d.data();return go("home")}}catch(e){toast("Tidak bisa terhubung ke server")}}
    go("auth");
  },1600);
  return `<section class="screen scene center"><div class="logo">AntiDrug<span>Challenge</span></div><div class="grow"></div>${pose("cowok","stop","mid")}<div class="load" role="progressbar" aria-label="Memuat"><i></i><span>Loading...</span></div></section>`;
},
auth(){
  const reg=state.mode==="register";
  return `<section class="screen scene"><div class="center"><div class="logo">AntiDrug<span>Challenge</span></div></div><div class="grow"></div>
  <form id="authForm" class="stack" novalidate>
    <label class="sr" for="un">Username</label><input id="un" placeholder="Username" autocomplete="username" maxlength="16">
    <label class="sr" for="pw">Password</label><input id="pw" type="password" placeholder="Password" autocomplete="${reg?"new-password":"current-password"}">
    ${reg?`<div class="pick" role="radiogroup" aria-label="Pilih karakter"><label>${pose("cowok","stop","thumb")}<input type="radio" name="av" value="cowok" checked>Cowok</label><label>${pose("cewek","stop","thumb")}<input type="radio" name="av" value="cewek">Cewek</label></div>`:""}
    <p class="err" id="err"></p>
    <button class="btn" type="submit">${reg?"Daftar":"Masuk"}</button>
    <p class="sw">${reg?"Sudah punya akun?":"Belum punya akun?"} <button type="button" class="link" data-mode="${reg?"login":"register"}">${reg?"Masuk":"Daftar"}</button></p>
  </form></section>`;
},
home(){
  const u=me(),lv=levelOf(u.points),pr=u.points%100;
  return `<section class="screen scene"><div class="player"><div class="pav">${pose(u.avatar,"stop","avatar")}</div><div class="pn"><strong>${esc(u.name)}</strong><span>Lv.${lv}</span></div><span class="coin">${u.points} poin</span></div>
  <div class="bar slim" aria-label="Menuju level ${lv+1}"><i style="width:${pr}%"></i></div>
  <div class="center"><div class="logo sm">AntiDrug<span>Challenge</span></div></div>
  <div class="center">${pose(u.avatar,"semangat","mid")}</div>
  <button class="btn play" data-go="map">Mulai Permainan</button>
  <button class="btn blue" data-go="misi">Misi Harian</button>
  <button class="btn blue" data-go="materi">Materi Edukasi</button>
  <button class="btn" data-go="rank">Papan Peringkat</button></section>
  <nav class="nav"><button class="tab" data-go="badge">Badge</button><button class="tab" data-go="profil">Profil</button><button class="tab" id="logout">Keluar</button></nav>`;
},
map(){
  const u=me(),P=[[50,88],[28,70],[66,52],[30,34],[62,16]],road=P.map(p=>`${p[0]*3},${p[1]*4}`).join(" ");
  return topBar("Peta Sekolah")+`<section class="screen"><p class="mute">Selesaikan tantangan berurutan untuk membuka tempat berikutnya. Lulus jika benar minimal 2 dari 3 soal.</p>
  <div class="mapbox"><svg viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="400" fill="#7ccf6a"/>
  <g fill="#5fb956"><circle cx="30" cy="150" r="16"/><circle cx="270" cy="300" r="18"/><circle cx="262" cy="70" r="14"/><circle cx="40" cy="330" r="15"/><circle cx="150" cy="30" r="12"/></g>
  <g><rect x="12" y="26" width="86" height="56" fill="#f3e6d2"/><rect x="12" y="18" width="86" height="12" fill="#e07b3c"/><rect x="214" y="120" width="72" height="60" fill="#ecd9c0"/><rect x="214" y="112" width="72" height="12" fill="#d96f32"/><rect x="200" y="300" width="84" height="56" fill="#f3e6d2"/><rect x="200" y="292" width="84" height="12" fill="#e07b3c"/></g>
  <polyline points="${road}" fill="none" stroke="#e8d3a6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${road}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8" opacity=".8"/></svg>
  ${STAGES.map((s,i)=>{const done=u.done.includes(s.id),open=i===0||u.done.includes(STAGES[i-1].id);
    return `<button class="pin ${done?"done":""} ${open?"":"lock"}" style="left:${P[i][0]}%;top:${P[i][1]}%" data-stage="${s.id}" ${open?"":"disabled"}><b>${done?"OK":open?i+1:"X"}</b>${s.name}</button>`}).join("")}</div></section>`;
},
quiz(){
  const s=STAGES.find(x=>x.id===state.stage),q=s.qs[state.i];
  return topBar("Kuis Edukasi","map")+`<section class="screen quiz"><div class="qwrap"><span class="qchip">${state.i+1}/${s.qs.length}</span><div class="card qcard"><h3>${q.q}</h3></div></div>
  <div class="stack" id="opts">${q.o.map((t,i)=>`<button class="opt" data-opt="${i}">${t}</button>`).join("")}</div><div id="fb" class="stack"></div></section>`;
},
hasil(){
  const s=STAGES.find(x=>x.id===state.stage),pass=state.ok>=2,u=me();
  return `<section class="screen scene center"><h1 class="big ${pass?"":"white"}">${pass?"LEVEL SELESAI!":"Belum Berhasil"}</h1>${pass?'<svg viewBox="0 0 220 130" class="medal" aria-hidden="true"><g fill="#f6b21a" stroke="#c98206" stroke-width="3"><path d="M62 62 C40 42 20 40 6 28 C8 54 22 82 62 90Z"/><path d="M158 62 C180 42 200 40 214 28 C212 54 198 82 158 90Z"/></g><circle cx="110" cy="76" r="50" fill="#f9c52a" stroke="#c98206" stroke-width="5"/><circle cx="110" cy="76" r="39" fill="#ffd75c" stroke="#e39a10" stroke-width="3"/><polygon transform="translate(0 -4) translate(110 80) scale(1.15) translate(-110 -80)" points="110,54 116.5,71.1 134.7,72 120.5,83.4 125.3,101 110,91 94.7,101 99.5,83.4 85.3,72 103.5,71.1" fill="#f4a400" stroke="#c98206" stroke-width="2"/></svg>':pose(u.avatar,"sedih","mid")}
  <p class="onsky">Benar <strong>${state.ok}</strong> dari ${s.qs.length} soal di ${s.name}.</p>
  ${pass?`<span class="pts">${state.gain?`+${state.gain} Poin`:"Tanpa tambahan poin"}</span>`:`<p class="onsky">Pelajari materinya lalu coba lagi.</p>`}
  <button class="btn purple" data-go="map">${pass?"Lanjut":"Kembali ke peta"}</button>${pass?"":`<button class="btn" data-stage="${s.id}">Coba lagi</button>`}</section>`;
},
materi(){
  const u=me();
  return topBar("Materi Edukasi")+`<section class="screen">${MATERI.map((m,i)=>`<details class="card" data-read="${i}"><summary><strong>${m.t}</strong>${u.read.includes(i)?' <span class="mute">(dibaca)</span>':""}</summary><p style="margin-top:8px">${m.b}</p></details>`).join("")}</section>`;
},
misi(){
  const u=me(),d=daily(u);
  return topBar("Misi Harian")+`<section class="screen"><p class="mute">Misi diperbarui setiap hari.</p>${MISI.map(m=>{const v=Math.min(d[m.key],m.need),ok=d.claimed.includes(m.id);
  return `<div class="card stack"><div class="row"><strong>${m.t}</strong><span class="chip">+${m.pts}</span></div><div class="bar"><i style="width:${v/m.need*100}%"></i></div><span class="mute">${ok?"Selesai":`${v}/${m.need}`}</span></div>`}).join("")}</section>`;
},
badge(){
  const u=me();
  return topBar("Badge Penghargaan")+`<section class="screen"><div class="badges">${BADGES.map(b=>{const on=u.badges.includes(b.id);return `<div class="card bd ${on?"":"off"}"><div class="ic">${b.n[0]}</div><strong>${b.n}</strong><p class="mute">${b.d}</p></div>`}).join("")}</div></section>`;
},
rank(){
  loadRank();
  return topBar("Papan Peringkat")+`<section class="screen"><p class="mute">Peringkat semua pemain.</p><ol class="rank card" id="rankList"><li>Memuat data...</li></ol></section>`;
},
profil(){
  const u=me();
  return topBar("Profil Pemain")+`<section class="screen"><div class="center stack" style="align-items:center">${pose(u.avatar,"senang")}<h2>${esc(u.name)}</h2></div>
  <div class="card stack"><div class="row"><span>Level</span><strong>${levelOf(u.points)}</strong></div><div class="row"><span>Total poin</span><strong>${u.points}</strong></div><div class="row"><span>Tantangan selesai</span><strong>${u.done.length}/${STAGES.length}</strong></div><div class="row"><span>Badge</span><strong>${u.badges.length}/${BADGES.length}</strong></div></div>
  <button class="btn ghost" data-go="badge">Lihat badge</button><button class="btn blue" id="logout">Keluar</button></section>`;
}};

async function loadRank(){
  let html;
  try{
    const snap=await db.collection("leaderboard").orderBy("points","desc").limit(50).get(),cur=me().name;
    html=snap.docs.map((d,i)=>{const u=d.data();return `<li class="${u.name===cur?"me":""}"><span class="n">${i+1}.</span><span>${esc(u.name)} (Lv ${levelOf(u.points)})</span><span class="sc">${u.points}</span></li>`}).join("")||"<li>Belum ada pemain.</li>";
  }catch(e){html="<li>Gagal memuat peringkat. Periksa koneksi.</li>"}
  const el=document.getElementById("rankList");if(el&&state.view==="rank")el.innerHTML=html;
}
function render(){
  const v=views[state.view]||views.home;
  if(!["splash","auth"].includes(state.view)&&!me()){state.view="auth";return render()}
  app.innerHTML=v();
  const sc=app.querySelector(".screen");if(sc)sc.scrollTop=0;
}

/* Aksi */
app.addEventListener("click",e=>{
  const t=e.target.closest("[data-go],[data-stage],[data-opt],[data-mode],#logout,#next");if(!t)return;
  if(t.dataset.go)return go(t.dataset.go);
  if(t.dataset.mode){state.mode=t.dataset.mode;return render()}
  if(t.dataset.stage)return go("quiz",{stage:t.dataset.stage,i:0,ok:0,locked:false});
  if(t.dataset.opt!==undefined)return answer(+t.dataset.opt);
  if(t.id==="next")return nextQ();
  if(t.id==="logout"){localStorage.removeItem("adc_session");cache.user=null;state.mode="login";go("auth")}
});
app.addEventListener("toggle",e=>{
  const d=e.target;if(!d.open||d.dataset.read===undefined)return;
  const i=+d.dataset.read;
  update(u=>{if(!u.read.includes(i)){u.read.push(i);daily(u).read++;if(u.read.length===MATERI.length)award(u,"pembaca");checkMissions(u)}});
},true);
app.addEventListener("submit",async e=>{
  if(e.target.id!=="authForm")return;e.preventDefault();
  const un=app.querySelector("#un").value.trim(),pw=app.querySelector("#pw").value,err=app.querySelector("#err"),btn=e.target.querySelector("[type=submit]");
  if(!/^[A-Za-z0-9_]{3,16}$/.test(un))return err.textContent="Username 3-16 karakter: huruf, angka, atau garis bawah.";
  if(pw.length<6)return err.textContent="Password minimal 6 karakter.";
  btn.disabled=true;err.textContent="";
  try{
    const h=await hash(pw),ref=db.collection("users").doc(un),snap=await ref.get();
    if(state.mode==="register"){
      if(snap.exists)throw {msg:"Username sudah dipakai, pilih yang lain."};
      const u={name:un,pass:h,avatar:app.querySelector("[name=av]:checked").value,points:0,done:[],badges:[],read:[],day:null};
      await ref.set({...u,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      await db.collection("leaderboard").doc(un).set({name:un,avatar:u.avatar,points:0});
      cache.user=u;
    }else{
      if(!snap.exists||snap.data().pass!==h)throw {msg:"Username atau password salah."};
      cache.user=snap.data();
    }
    store.write("adc_session",un);go("home");
  }catch(x){err.textContent=x.msg||"Tidak bisa terhubung ke server. Coba lagi.";btn.disabled=false}
});

function answer(i){
  if(state.locked)return;state.locked=true;
  const s=STAGES.find(x=>x.id===state.stage),q=s.qs[state.i],opts=app.querySelectorAll(".opt"),good=i===q.a;
  opts.forEach((o,k)=>{o.disabled=true;if(k===q.a)o.classList.add("right");else if(k===i)o.classList.add("wrong")});
  if(good){state.ok++;update(u=>{daily(u).correct++;checkMissions(u)})}
  const last=state.i===s.qs.length-1;
  app.querySelector("#fb").innerHTML=`<div class="card qcard"><strong>${good?"Benar!":"Kurang tepat."}</strong><p>${q.e}</p></div><button class="btn" id="next">${last?"Lihat hasil":"Soal berikutnya"}</button>`;
  app.querySelector("#next").focus();
}
function nextQ(){
  const s=STAGES.find(x=>x.id===state.stage);
  if(state.i<s.qs.length-1){state.i++;state.locked=false;return render()}
  let gain=0;
  if(state.ok>=2)update(u=>{
    if(!u.done.includes(s.id)){
      u.done.push(s.id);gain=state.ok*10+50;u.points+=gain;daily(u).stages++;
      award(u,"pemula");if(u.done.length>=3)award(u,"penjelajah");if(u.done.length===STAGES.length)award(u,"juara");
      if(state.ok===s.qs.length)award(u,"sempurna");checkMissions(u);
    }});
  go("hasil",{gain});
}
render();
