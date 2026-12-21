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
function topBar(title,back="home"){return `<header class="topbar"><button class="back" data-go="${back}" aria-label="Kembali">${IC.back}</button><h2>${title}</h2><span class="tb-end" aria-hidden="true">${back==="home"?"":""}</span></header>`}


const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const IC={
 star:'<svg viewBox="0 0 24 24"><polygon points="12,1.5 15,8.6 22.5,9.3 16.8,14.3 18.5,21.8 12,17.9 5.5,21.8 7.2,14.3 1.5,9.3 9,8.6" fill="#ffc933" stroke="#d98a00" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M2 5c4-1.5 7-1 10 1v14c-3-2-6-2.5-10-1z" fill="#2f7be0" stroke="#14306b" stroke-width="1.4"/><path d="M22 5c-4-1.5-7-1-10 1v14c3-2 6-2.500 10-1z" fill="#4c97f5" stroke="#14306b" stroke-width="1.4"/></svg>',
 trophy:'<svg viewBox="0 0 24 24"><path d="M7 3h10v6a5 5 0 0 1-10 0z" fill="#ffc933" stroke="#a86400" stroke-width="1.4"/><path d="M7 5H3c0 4 2 6 4 6M17 5h4c0 4-2 6-4 6" fill="none" stroke="#a86400" stroke-width="1.6"/><rect x="10.5" y="13" width="3" height="4" fill="#e0a010"/><rect x="7" y="17" width="10" height="4" rx="1" fill="#b36a1c"/></svg>',
 burger:'<svg viewBox="0 0 24 24"><path d="M3 11a9 7 0 0 1 18 0z" fill="#e9951f" stroke="#7a3d00" stroke-width="1.3"/><rect x="3" y="12.5" width="18" height="2.500" rx="1" fill="#4aa83a"/><rect x="3" y="15" width="18" height="3" rx="1" fill="#7a3d00"/><path d="M3 18.500h18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#e9951f" stroke="#7a3d00" stroke-width="1.3"/></svg>',
 ball:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#222" stroke-width="1.5"/><polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="#222"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="11" rx="2.500" fill="#cfd6e6"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="#cfd6e6" stroke-width="2.600"/></svg>',
 lockY:'<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="11" rx="2.500" fill="#ffc933" stroke="#b97b00" stroke-width="1.2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="#e0a010" stroke-width="2.600"/><circle cx="12" cy="16" r="1.600" fill="#7a4a00"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.500" fill="#14306b"/><path d="M3.500 21c0-5 3.800-7.500 8.500-7.500s8.500 2.500 8.500 7.500z" fill="#14306b"/></svg>',
 pass:'<svg viewBox="0 0 24 24"><rect x="4.500" y="10.500" width="15" height="11" rx="2.500" fill="#14306b"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="#14306b" stroke-width="2.600"/><circle cx="12" cy="16" r="1.600" fill="#fff"/></svg>',
 coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.500" fill="#ffc933" stroke="#d98a00" stroke-width="1.500"/><circle cx="12" cy="12" r="7" fill="none" stroke="#e8a000" stroke-width="1.400"/></svg>',
 play:'<svg viewBox="0 0 24 24"><polygon points="6,3 21,12 6,21" fill="#5a2a0a"/></svg>',
 check:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#fff" stroke="#14306b" stroke-width="1.600"/><path d="M7 12.500l3.500 3.500L17 8.500" fill="none" stroke="#2e9d5b" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 medal:'<svg viewBox="0 0 24 24"><path d="M7 14l-2 8 4-2 3 2 1-8zM17 14l2 8-4-2-3 2-1-8z" fill="#f0a400"/><circle cx="12" cy="9" r="7" fill="#ffc933" stroke="#d98a00" stroke-width="1.500"/><polygon points="12,5 13.300,8 16.500,8.300 14,10.400 14.800,13.500 12,11.800 9.200,13.500 10,10.400 7.500,8.300 10.700,8" fill="#fff3b0"/></svg>',
 person:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1d4fb3" stroke="#fff" stroke-width="1.500"/><circle cx="12" cy="9" r="3.600" fill="#fff"/><path d="M5 20c0-4 3.200-6 7-6s7 2 7 6z" fill="#fff"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><g fill="#fff"><circle cx="12" cy="12" r="7"/><rect x="10.200" y="1.500" width="3.600" height="21" rx="1"/><rect x="10.200" y="1.500" width="3.600" height="21" rx="1" transform="rotate(45 12 12)"/><rect x="10.200" y="1.500" width="3.600" height="21" rx="1" transform="rotate(90 12 12)"/><rect x="10.200" y="1.500" width="3.600" height="21" rx="1" transform="rotate(135 12 12)"/></g><circle cx="12" cy="12" r="3.200" fill="#17665a"/></svg>',
 bulb:'<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2z" fill="#ffd23a" stroke="#a86400" stroke-width="1.500"/><rect x="8.500" y="18" width="7" height="3.500" rx="1.200" fill="#b36a1c"/><path d="M12 7v5" stroke="#a86400" stroke-width="1.800" stroke-linecap="round"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" fill="#14306b"/><rect x="14" y="5" width="4" height="14" rx="1" fill="#14306b"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M20 12H5M11 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const STAGE_ICON={gerbang:"star",kelas:"star",perpustakaan:"book",kantin:"burger",lapangan:"ball"};

const views={
splash(){
  setTimeout(async()=>{
    if(state.view!=="splash")return;
    const n=store.read("adc_session",null);
    if(n){try{const d=await db.collection("users").doc(n).get();if(d.exists){cache.user=d.data();return go("home")}}catch(e){toast("Tidak bisa terhubung ke server")}}
    go("auth");
  },1600);
  return `<section class="pg bg-splash" style="--ar:.4745"><div class="abs" style="top:calc(var(--H)*.895)"><div class="ldbar" role="progressbar" aria-label="Memuat"><i></i></div></div><p class="abs loadtxt" style="top:calc(var(--H)*.945)">Loading...</p></section>`;
},
auth(){
  const reg=state.mode==="register";
  return `<section class="pg bg-login" style="--ar:.4992"><form id="authForm" class="abs form" style="top:calc(var(--H)*.40)" novalidate>
    <div class="fld">${IC.user}<label class="sr" for="un">Username</label><input id="un" placeholder="Username" autocomplete="username" maxlength="16"></div>
    <div class="fld">${IC.pass}<label class="sr" for="pw">Password</label><input id="pw" type="password" placeholder="Password" autocomplete="${reg?"new-password":"current-password"}"></div>
    ${reg?`<div class="pick" role="radiogroup" aria-label="Pilih karakter"><label>${pose("cowok","stop","thumb")}<input type="radio" name="av" value="cowok" checked><span>Cowok</span></label><label>${pose("cewek","stop","thumb")}<input type="radio" name="av" value="cewek"><span>Cewek</span></label></div>`:""}
    <p class="err" id="err"></p>
    <button class="pill y" type="submit"><span>${reg?"Daftar":"Masuk"}</span></button>
    <p class="sw">${reg?"Sudah punya akun?":"Belum punya akun?"} <button type="button" class="link" data-mode="${reg?"login":"register"}">${reg?"Masuk":"Daftar"}</button></p>
  </form></section>`;
},
home(){
  const u=me(),lv=levelOf(u.points);
  return `<section class="pg bg-login col" style="--ar:.4992"><div class="body"><div class="hdr"><div class="pav">${pose(u.avatar,"stop","avatar")}</div><div class="hn"><strong>${esc(u.name)}</strong><span>Lv. ${lv}</span></div><span class="coinb">${IC.coin}<b>${u.points}</b></span></div>
  <div style="height:calc(var(--H)*.37 - 64px)"></div>
  <div class="center">${pose(u.avatar,"semangat","hm")}</div>
  <div class="menu"><button class="pill y lg" data-go="map">${IC.play}<span>Mulai Permainan</span></button>
  <button class="pill b" data-go="misi">${IC.check}<span>Misi Harian</span></button>
  <button class="pill b" data-go="materi">${IC.book}<span>Materi Edukasi</span></button>
  <button class="pill y2" data-go="rank">${IC.trophy}<span>Papan Peringkat</span></button></div></div>
  <nav class="gnav"><button data-go="badge">${IC.medal}<span>Badge</span></button><button data-go="profil">${IC.person}<span>Profil</span></button><button data-go="setting">${IC.gear}<span>Pengaturan</span></button></nav></section>`;
},
map(){
  const u=me(),P=[[38,93],[30,74],[62,55],[70,36],[36,17]];
  return `<header class="topbar mapbar"><button class="back" data-go="home" aria-label="Kembali">${IC.back}</button><h2>Peta Sekolah</h2><span class="tb-end" aria-hidden="true">${IC.lockY}</span></header>
  <div class="mapscroll"><div class="mapimg">${STAGES.map((s,i)=>{const done=u.done.includes(s.id),open=i===0||u.done.includes(STAGES[i-1].id),cur=open&&!done;
    return `<button class="pin ${cur?"cur":""} ${done?"done":""} ${open?"":"lock"}" style="left:${P[i][0]}%;top:${P[i][1]}%" data-stage="${s.id}" ${open?"":"disabled"}><i>${open?IC[STAGE_ICON[s.id]]:IC.lock}</i><span>${s.name}</span></button>`}).join("")}</div></div>`;
},
quiz(){
  const q=state.qs[state.i];
  return `<header class="topbar quizbar"><button class="back" data-go="map" aria-label="Kembali ke peta">${IC.back}</button><h2>Kuis Edukasi</h2><button class="pausebtn" data-act="pause" aria-label="Jeda">${IC.pause}</button></header>
  <section class="screen quiz"><div class="qwrap"><span class="qchip">${state.i+1}/${state.qs.length}</span><div class="qcard"><h3>${q.q}</h3></div></div>
  <div class="stack" id="opts">${q.o.map((t,i)=>`<button class="opt" data-opt="${i}">${t}</button>`).join("")}</div><div id="fb" class="stack"></div></section>
  <div class="overlay" id="pz" hidden><div class="dlg"><h2>Jeda</h2><button class="pill y" data-act="resume"><span>Lanjutkan</span></button><button class="pill b" data-go="map"><span>Keluar ke peta</span></button></div></div>`;
},
hasil(){
  const s=STAGES.find(x=>x.id===state.stage),n=state.qs.length,pass=state.ok>=PASS_MARK,u=me();
  const info=`<p class="abs onsky" style="top:calc(var(--H)*.86)">Benar <strong>${state.ok}</strong> dari ${n} soal di ${s.name}${pass?"":`. Lulus jika benar minimal ${PASS_MARK}.`}</p>`;
  if(pass)return `<section class="pg bg-result" style="--ar:.4507"><div class="abs ctr" style="top:calc(var(--H)*.62)"><span class="ptschip">${state.gain?`+${state.gain} Poin`:"Tanpa tambahan poin"}</span></div>
  <div class="abs ctr" style="top:calc(var(--H)*.745)"><button class="pill p" data-go="map"><span>Lanjut</span></button></div>${info}</section>`;
  return `<section class="pg bg-login" style="--ar:.4992"><div class="abs ctr failbox" style="top:calc(var(--H)*.40)"><h1 class="big white">Belum Berhasil</h1>${pose(u.avatar,"sedih","hm")}</div>
  <div class="abs ctr col2" style="top:calc(var(--H)*.73)"><button class="pill y" data-stage="${s.id}"><span>Coba lagi</span></button><button class="pill b" data-go="map"><span>Kembali ke peta</span></button></div>${info}</section>`;
},
setting(){
  const u=me();
  return topBar("Pengaturan")+`<section class="screen"><div class="card stack"><div class="row"><span>Akun</span><strong>${esc(u.name)}</strong></div><div class="row"><span>Versi</span><strong>1.0</strong></div></div><button class="btn blue" id="logout">Keluar dari akun</button></section>`;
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
  const sc=app.querySelector(".screen");if(sc)sc.scrollTop=0;const ms=app.querySelector(".mapscroll");if(ms)ms.scrollTop=ms.scrollHeight;
}

/* Aksi */
app.addEventListener("click",e=>{
  const t=e.target.closest("[data-go],[data-stage],[data-opt],[data-mode],[data-act],#logout,#next");if(!t)return;
  if(t.dataset.go)return go(t.dataset.go);
  if(t.dataset.mode){state.mode=t.dataset.mode;return render()}
  if(t.dataset.act){const z=app.querySelector("#pz");if(z)z.hidden=t.dataset.act!=="pause";return}
  if(t.dataset.stage)return startStage(t.dataset.stage);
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

function startStage(id){
  const s=STAGES.find(x=>x.id===id);
  const qs=shuffle(s.qs).map(r=>{const o=shuffle(r.slice(1,5));return {q:r[0],o,a:o.indexOf(r[1]),e:r[5]}});
  go("quiz",{stage:id,i:0,ok:0,locked:false,qs});
}
function answer(i){
  if(state.locked)return;state.locked=true;
  const q=state.qs[state.i],opts=app.querySelectorAll(".opt"),good=i===q.a;
  opts.forEach((o,k)=>{o.disabled=true;if(k===q.a)o.classList.add("right");else if(k===i)o.classList.add("wrong")});
  if(good){state.ok++;update(u=>{daily(u).correct++;checkMissions(u)})}
  const last=state.i===state.qs.length-1;
  app.querySelector("#fb").innerHTML=`<div class="fbk"><i>${IC.bulb}</i><div><strong>${good?"Benar!":"Kurang tepat."}</strong><p>${q.e}</p></div></div><button class="pill y" id="next"><span>${last?"Lihat hasil":"Soal berikutnya"}</span></button>`;
  const nx=app.querySelector("#next");nx.focus();nx.scrollIntoView({block:"nearest"});
}
function nextQ(){
  const s=STAGES.find(x=>x.id===state.stage);
  if(state.i<state.qs.length-1){state.i++;state.locked=false;return render()}
  let gain=0;
  if(state.ok>=PASS_MARK)update(u=>{
    if(!u.done.includes(s.id)){
      u.done.push(s.id);gain=state.ok*10+50;u.points+=gain;daily(u).stages++;
      award(u,"pemula");if(u.done.length>=3)award(u,"penjelajah");if(u.done.length===STAGES.length)award(u,"juara");
      if(state.ok===state.qs.length)award(u,"sempurna");checkMissions(u);
    }});
  go("hasil",{gain});
}
render();
