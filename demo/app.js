"use strict";

const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icons = {
  dashboard:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="14" y="3" width="7" height="8" rx="2"/><rect x="3" y="14" width="8" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  reports:'<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7"/>',
  repairs:'<path d="M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-4 3-3-3z"/>',
  buildings:'<path d="M4 21V5l11-2v18 M15 9h5v12 M2 21h20 M8 8h3 M8 12h3 M8 16h3"/>',
  offices:'<path d="M3 8h18v13H3z M8 8V4h8v4 M3 13h18"/>',
  technicians:'<path d="M4 20c0-5 3-8 8-8s8 3 8 8 M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/>',
  users:'<path d="M3 20c0-4 3-7 7-7s7 3 7 7 M6 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M17 5a4 4 0 0 1 0 8 M19 15c2 1 3 3 3 5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  alert:'<path d="M12 3 2 21h20z M12 9v5 M12 17v1"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name]||icons.reports)+'</svg>'}
const labels={dashboard:"Dashboard",reports:"Laporan",repairs:"Tindak lanjut",buildings:"Gedung",offices:"Instansi",technicians:"Teknisi",users:"Pengguna"};
const singular={reports:"Laporan",repairs:"Tindak lanjut",buildings:"Gedung",offices:"Instansi",technicians:"Teknisi",users:"Pengguna"};
const statuses=["Menunggu","Survei Lapangan","Ditugaskan","Dalam Antrean","Diproses","Selesai","Ditolak"];
const repairStatuses=["Survei Lapangan","Ditugaskan","Diproses","Selesai","Ditolak"];
const types=["Elektrikal","Plumbing","Struktur","Fasilitas","Lainnya"];
const dateOffset = n => {const d=new Date(); d.setDate(d.getDate()+n); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
function seed(){
 return {
  offices:[{id:1,name:"Instansi Demo A"},{id:2,name:"Instansi Demo B"}],
  buildings:[{id:1,name:"Gedung Layanan A",office:1,address:"Lokasi simulasi A",floors:3,facilities:"Ruang layanan"},{id:2,name:"Gedung Administrasi B",office:2,address:"Lokasi simulasi B",floors:2,facilities:"Ruang administrasi"},{id:3,name:"Gedung Pertemuan C",office:1,address:"Lokasi simulasi C",floors:1,facilities:"Aula"}],
  technicians:[{id:1,name:"Teknisi Demo A",availability:"Tersedia"},{id:2,name:"Teknisi Demo B",availability:"Sibuk"}],
  users:[{id:1,name:"Pelapor Demo",office:1},{id:2,name:"Pengguna Demo B",office:2}],
  reports:[
   {id:1,building:1,reporter:1,date:dateOffset(0),type:"Elektrikal",priority:"Urgent",description:"Lampu ruang layanan tidak menyala.",status:"Menunggu"},
   {id:2,building:2,reporter:2,date:dateOffset(-1),type:"Plumbing",priority:"Tidak Urgent",description:"Keran ruang administrasi bocor.",status:"Diproses"},
   {id:3,building:3,reporter:1,date:dateOffset(-3),type:"Fasilitas",priority:"Tidak Urgent",description:"Pegangan pintu aula perlu diganti.",status:"Selesai"},
   {id:4,building:1,reporter:1,date:dateOffset(-2),type:"Struktur",priority:"Urgent",description:"Dinding koridor perlu diperiksa.",status:"Survei Lapangan"}
  ],
  repairs:[
   {id:1,report:2,technician:2,start:dateOffset(-1),end:"",description:"Pemeriksaan dan penggantian keran.",status:"Diproses"},
   {id:2,report:3,technician:1,start:dateOffset(-3),end:dateOffset(-2),description:"Penggantian pegangan pintu.",status:"Selesai"},
   {id:3,report:4,technician:0,start:"",end:"",description:"Menunggu hasil survei lapangan.",status:"Survei Lapangan"}
  ]
 };
}
let data=seed(), role="admin", page="dashboard", query="", filter="Semua", editing=null, confirmAction=null, toastTimer;
const nameOf=(collection,id)=>data[collection].find(x=>x.id===Number(id))?.name||"Belum ditentukan";
const reportName=id=>{const r=data.reports.find(x=>x.id===Number(id));return r ? "LP-"+String(r.id).padStart(3,"0")+" · "+nameOf("buildings",r.building):"Laporan tidak tersedia"};
const reportId=id=>"LP-"+String(id).padStart(3,"0");
const fmtDate=s=>s ? new Date(s+"T12:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}) : "—";
const visibleReports=()=>data.reports.filter(r=>role==="admin"||r.reporter===1);
const nextId=kind=>Math.max(0,...data[kind].map(x=>x.id))+1;
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2600)}
function badge(status){
 const color=({"Selesai":"green","Diproses":"blue","Ditugaskan":"blue","Survei Lapangan":"blue","Menunggu":"amber","Dalam Antrean":"amber","Ditolak":"red","Urgent":"red","Tersedia":"green","Sibuk":"amber"})[status]||"";
 return '<span class="badge '+color+'">'+esc(status)+'</span>';
}
function allowed(){return role==="admin"?Object.keys(labels):["dashboard","reports"]}
function navigate(p){closeEditor();page=allowed().includes(p)?p:"dashboard";query="";filter="Semua";if(location.hash!=="#"+page)location.hash=page;render()}
function render(){
 $("crumb").textContent=labels[page];
 $("role").value=role;
 document.body.dataset.role=role;
 $("avatar").textContent=role==="admin"?"AU":"PU";
 const groups=role==="admin"?[
  ["",["dashboard"]],["Laporan Masuk",["reports"]],["Tindak Lanjut",["repairs"]],["Kelola Data",["buildings","offices","technicians","users"]]
 ]:[["",["dashboard"]],["Laporan",["reports"]]];
 const navLabels={reports:role==="admin"?"Laporan Masuk":"Laporan",repairs:"Tindak Lanjut Perbaikan",buildings:"Kelola Gedung",offices:"Kelola Instansi",technicians:"Kelola Teknisi",users:"Kelola Pengguna"};
 $("navigation").innerHTML=groups.map(([heading,items])=>
  (heading?'<div class="nav-group">'+heading+'</div>':"")+
  items.map(k=>'<button class="nav-item '+(k===page?"active":"")+'" data-nav="'+k+'" '+(k===page?'aria-current="page"':"")+'>'+icon(k)+esc(navLabels[k]||labels[k])+'</button>').join("")
 ).join("");
 $("content").innerHTML=page==="dashboard"?dashboard():listPage();
 if(page!=="dashboard")refreshTable();
}
function dashboard(){
 const rows=visibleReports(), total=rows.length;
 const count=s=>rows.filter(r=>r.status===s).length;
 const stats=role==="admin"?[
  ["Total Laporan Masuk",total,"Semua laporan yang diterima","amber"],
  ["Laporan Hari Ini",rows.filter(r=>r.date===dateOffset(0)).length,"Laporan yang masuk hari ini","blue"],
  ["Perbaikan Selesai",count("Selesai"),"Total perbaikan yang telah selesai","green"],
  ["Perbaikan Dalam Proses",count("Diproses"),"Sedang dikerjakan teknisi","amber"],
  ["Laporan Urgent",rows.filter(r=>r.priority==="Urgent").length,"Membutuhkan perhatian segera","red"],
  ["Laporan Menunggu",count("Menunggu"),"Belum ditindaklanjuti","gray"],
  ["Tingkat Penyelesaian",(total?Math.round(100*count("Selesai")/total):0)+"%","Persentase laporan selesai","red"],
  ["Rata-rata Waktu Perbaikan",averageDays()+" hari","Dari perbaikan yang selesai","blue"]
 ]:[
  ["Total Laporan",total,"Semua laporan Anda","amber"],
  ["Laporan Diproses",count("Diproses"),"Laporan sedang ditindaklanjuti","blue"],
  ["Laporan Selesai",count("Selesai"),"Laporan yang telah selesai","green"]
 ];
 return '<h1 class="dashboard-heading">Dashboard</h1><div class="welcome-card"><div class="welcome-avatar">'+(role==="admin"?"AU":"PU")+'</div><div><strong>Welcome</strong><div>'+(role==="admin"?"Admin User":"Pengguna")+'</div></div></div>'+
 '<div class="stat-grid">'+stats.map(([label,value,note,color])=>'<div class="stat-card '+color+'"><div class="stat-label">'+esc(label)+'</div><strong>'+esc(value)+'</strong><div class="stat-note">'+esc(note)+'</div></div>').join("")+'</div>'+
 '<div class="panel"><div class="panel-head"><h2>Laporan Masuk Terbaru</h2><button class="btn ghost" data-nav="reports">Lihat semua</button></div>'+reportTable([...rows].sort((a,b)=>b.id-a.id).slice(0,5))+'</div>'+
 '<div class="notice">Demo portofolio · Data sementara di browser. Reset tersedia pada menu akun.</div>';
}
function averageDays(){
 const days=data.repairs.filter(r=>r.status==="Selesai"&&r.start&&r.end).map(r=>(new Date(r.end)-new Date(r.start))/86400000);
 return days.length?Math.round(days.reduce((a,b)=>a+b,0)/days.length):0;
}
function table(headers,rows){return '<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+(rows.length?rows.join(""):'<tr><td class="empty" colspan="'+headers.length+'">Tidak ada data yang sesuai.</td></tr>')+'</tbody></table></div>'}
function actions(kind,id){
 return '<div class="row-actions"><button class="small-btn" data-view="'+kind+'" data-id="'+id+'">Detail</button><button class="small-btn" data-edit="'+kind+'" data-id="'+id+'">Edit</button><button class="small-btn" data-delete="'+kind+'" data-id="'+id+'">Hapus</button></div>';
}
function reportTable(rows){
 const admin=role==="admin";
 const headers=admin?["Pelapor","Gedung","Tanggal Lapor","Deskripsi","Tipe Kerusakan","Tingkat Kepentingan","Status","Aksi"]:["Gedung","Tanggal Lapor","Deskripsi","Tipe Kerusakan","Tingkat Kepentingan","Status","Aksi"];
 return table(headers,rows.map(r=>'<tr>'+
  (admin?'<td>'+esc(nameOf("users",r.reporter))+'</td>':"")+
  '<td class="row-title">'+esc(nameOf("buildings",r.building))+'</td><td>'+fmtDate(r.date)+'</td><td class="description-cell">'+esc(r.description)+'</td><td>'+esc(r.type)+'</td><td>'+badge(r.priority)+'</td><td>'+badge(r.status)+'</td><td>'+actions("reports",r.id)+'</td></tr>'));
}
function getRows(kind){
 let rows=kind==="reports"?visibleReports():data[kind];
 if(filter!=="Semua"&&kind==="reports")rows=rows.filter(r=>r.status===filter);
 if(query)rows=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(query)|| (r.building&&nameOf("buildings",r.building).toLowerCase().includes(query))||(r.report&&reportName(r.report).toLowerCase().includes(query)));
 return [...rows].sort((a,b)=>b.id-a.id);
}
function dataTable(kind,rows){
 if(kind==="reports")return reportTable(rows);
 if(kind==="repairs")return table(["Laporan","Teknisi","Mulai","Status","Aksi"],rows.map(r=>'<tr><td class="row-title">'+esc(reportName(r.report))+'</td><td>'+esc(r.technician?nameOf("technicians",r.technician):"Belum ditugaskan")+'</td><td>'+fmtDate(r.start)+'</td><td>'+badge(r.status)+'</td><td>'+actions(kind,r.id)+'</td></tr>'));
 const columns={
  buildings:[["Nama","name"],["Instansi","office"],["Alamat","address"],["Lantai","floors"]],
  offices:[["Nama","name"]],
  technicians:[["Nama","name"],["Ketersediaan","availability"]],
  users:[["Nama","name"],["Instansi","office"]]
 }[kind];
 return table([...columns.map(c=>c[0]),"Aksi"],rows.map(r=>'<tr>'+columns.map(([label,key])=>'<td>'+(key==="office"?esc(nameOf("offices",r.office)):key==="availability"?badge(r.availability):esc(r[key]))+'</td>').join("")+'<td>'+actions(kind,r.id)+'</td></tr>'));
}
function listPage(){
 return '<div class="page-head"><h1>'+labels[page]+'</h1><button class="btn primary" data-new="'+page+'">+ New '+singular[page]+'</button></div>'+
 '<div class="panel"><div class="panel-head"><h3>Daftar '+labels[page]+'</h3><span class="id" id="count"></span></div><div class="toolbar"><input id="search" type="search" placeholder="Cari data..." aria-label="Cari data">'+
 (page==="reports"?'<select id="filter" aria-label="Filter status">'+["Semua",...statuses].map(s=>'<option>'+esc(s)+'</option>').join("")+'</select>':"")+'</div><div id="table-data">'+dataTable(page,getRows(page))+'</div></div>';
}
function refreshTable(){const target=$("table-data");if(target){const rows=getRows(page);target.innerHTML=dataTable(page,rows);$("count").textContent=rows.length+" data"}}
const field=(key,label,type="text",options=null,required=true)=>({key,label,type,options,required});
const refs=kind=>data[kind].map(x=>[x.id,x.name]);
function schema(kind){
 const select=(key,label,opts,required=true)=>field(key,label,"select",opts,required);
 const text=(key,label,required=true)=>field(key,label,"text",null,required);
 switch(kind){
  case "reports":return [select("building","Gedung",refs("buildings")),field("date","Tanggal lapor","date"),select("type","Tipe kerusakan",types),select("priority","Kepentingan",["Urgent","Tidak Urgent"]),field("description","Deskripsi","textarea"),field("photo","Foto kerusakan (maks. 2 MB)","file",null,false),...(role==="admin"?[select("reporter","Pelapor",refs("users")),select("status","Status",statuses)]:[])];
  case "repairs":return [select("report","Laporan",data.reports.map(r=>[r.id,reportName(r.id)])),select("technician","Teknisi",[[0,"Belum ditugaskan"],...refs("technicians")],false),field("start","Tanggal mulai","date",null,false),field("end","Tanggal selesai","date",null,false),field("description","Deskripsi perbaikan","textarea"),select("status","Status",repairStatuses)];
  case "buildings":return [select("office","Instansi",refs("offices")),text("name","Nama gedung"),text("address","Alamat"),field("floors","Jumlah lantai","number"),field("facilities","Fasilitas","textarea",null,false)];
  case "offices":return [text("name","Nama instansi")];
  case "technicians":return [text("name","Nama teknisi"),select("availability","Ketersediaan",["Tersedia","Sibuk"])];
  case "users":return [text("name","Nama pengguna"),select("office","Instansi",refs("offices"))];
 }
}
function formOpen(kind,id=0,view=false){
 if(!allowed().includes(kind))return;
 const record=data[kind].find(x=>x.id===id);
 if(id&&!record)return;
 if(kind==="reports"&&id&&role==="user"&&record.reporter!==1)return;
 editing={kind,id,view};
 const defaults={date:dateOffset(0),status:kind==="repairs"?"Survei Lapangan":"Menunggu",priority:"Tidak Urgent",type:types[0],reporter:1,technician:0,floors:1,availability:"Tersedia"};
 const values=record||defaults;
 $("modal-title").textContent=(view?"Detail ":id?"Edit ":"Create ")+singular[kind];
 $("form-error").textContent="";
 $("fields").innerHTML=schema(kind).map(f=>{
  const v=values[f.key]??"";
  const attr=' name="'+f.key+'" '+(f.required?"required ":"")+(view?"disabled ":"");
  let control;
  if(f.type==="select"){
   const opts=f.options.map(o=>Array.isArray(o)?o:[o,o]);
   control='<select'+attr+'><option value="">Pilih '+esc(f.label)+'</option>'+opts.map(([key,label])=>'<option value="'+esc(key)+'" '+(String(v)===String(key)?"selected":"")+'>'+esc(label)+'</option>').join("")+'</select>';
  }else if(f.type==="file")control='<input'+attr+' type="file" accept="image/*">'+(v?'<img class="attachment" src="'+esc(v)+'" alt="Foto laporan">':"");
  else if(f.type==="textarea")control='<textarea'+attr+' maxlength="500">'+esc(v)+'</textarea>';
  else control='<input'+attr+' type="'+f.type+'" value="'+esc(v)+'" '+(f.type==="number"?'min="1" max="999" step="1"':'maxlength="150"')+'>';
  return '<label class="field">'+esc(f.label)+(f.required?" *":"")+control+'</label>';
 }).join("");
 $("edit-form").querySelector('[type="submit"]').hidden=view;
 $("cancel").textContent=view?"Tutup":"Batal";
 $("content").hidden=true;$("modal").hidden=false;$("crumb").textContent=labels[page]+" / "+(view?"Detail":id?"Edit":"Create");window.scrollTo(0,0);
}
async function save(e){
 e.preventDefault();
 if(!editing||editing.view)return;
 const {kind,id}=editing, form=new FormData($("edit-form")), record={};
 for(const f of schema(kind)){
  if(f.type==="file"){
   const file=form.get(f.key);
   const previous=data[kind].find(r=>r.id===id)?.photo||"";
   if(file&&file.size){
    if(!file.type.startsWith("image/")||file.size>2*1024*1024){$("form-error").textContent="Pilih gambar maksimal 2 MB.";return}
    try{record[f.key]=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})}
    catch{$("form-error").textContent="Foto tidak dapat dibaca.";return}
   }else record[f.key]=previous;
   continue;
  }
  const val=String(form.get(f.key)??"").trim();
  if(f.required&&!val){$("form-error").textContent=f.label+" wajib diisi.";return}
  record[f.key]=["building","reporter","report","technician","office","floors"].includes(f.key)?Number(val):val;
 }
 if(kind==="reports"&&role==="user"){record.reporter=1;record.status=data.reports.find(r=>r.id===id)?.status||"Menunggu"}
 if(kind==="repairs"&&record.start&&record.end&&record.end<record.start){$("form-error").textContent="Tanggal selesai harus setelah atau sama dengan tanggal mulai.";return}
 if(kind==="repairs"&&data.repairs.some(r=>r.report===record.report&&r.id!==id)){$("form-error").textContent="Laporan sudah memiliki tindak lanjut. Edit catatan yang ada.";return}
 if(kind==="repairs"&&record.status==="Selesai"&&!record.end){$("form-error").textContent="Isi tanggal selesai untuk status Selesai.";return}
 const old=data[kind].find(r=>r.id===id);
 if(kind==="repairs"&&old&&old.report!==record.report){const prev=data.reports.find(r=>r.id===old.report);if(prev)prev.status="Menunggu"}
 if(id){Object.assign(old,record)}else{record.id=nextId(kind);data[kind].push(record)}
 if(kind==="repairs"){const linked=data.reports.find(r=>r.id===record.report);if(linked)linked.status=record.status}
 if(kind==="reports"&&id){const repair=data.repairs.find(r=>r.report===id);if(repair)repair.status=record.status}
 closeEditor();render();refreshTable();toast(id?"Perubahan disimpan":"Data berhasil ditambahkan");
}
function confirmBox(message,action){
 $("confirm-text").textContent=message;confirmAction=action;$("confirm").showModal();
}
function deleteRecord(kind,id){
 if(!allowed().includes(kind))return;
 const r=data[kind].find(x=>x.id===id);if(!r)return;
 if(role==="user"&&(kind!=="reports"||r.reporter!==1))return;
 const referenced=(kind==="buildings"&&data.reports.some(x=>x.building===id))||
  (kind==="offices"&&(data.buildings.some(x=>x.office===id)||data.users.some(x=>x.office===id)))||
  (kind==="technicians"&&data.repairs.some(x=>x.technician===id))||
  (kind==="users"&&(id===1||data.reports.some(x=>x.reporter===id)))||
  (kind==="reports"&&data.repairs.some(x=>x.report===id));
 if(referenced){toast("Data masih digunakan oleh catatan lain.");return}
 confirmBox("Hapus "+singular[kind].toLowerCase()+" ini dari demo?",()=>{
  data[kind]=data[kind].filter(x=>x.id!==id);
  if(kind==="repairs"){const linked=data.reports.find(x=>x.id===r.report);if(linked)linked.status="Menunggu"}
  render();refreshTable();toast("Data dihapus");
 });
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 const d=b.dataset;
 if(d.nav){navigate(d.nav);return}
 if(d.new){formOpen(d.new);return}
 if(d.view||d.edit){formOpen(d.view||d.edit,Number(d.id),Boolean(d.view));return}
 if(d.delete)deleteRecord(d.delete,Number(d.id));
});
document.addEventListener("input",e=>{if(e.target.id==="search"){query=e.target.value.trim().toLowerCase();refreshTable()}});
document.addEventListener("change",e=>{if(e.target.id==="filter"){filter=e.target.value;refreshTable()}});
$("edit-form").addEventListener("submit",save);
function closeEditor(){
 $("modal").hidden=true;$("content").hidden=false;editing=null;
 if(typeof page!=="undefined")$("crumb").textContent=labels[page];
}
$("close").onclick=$("cancel").onclick=()=>{closeEditor();render();window.scrollTo(0,0)};
$("role").onchange=e=>{role=e.target.value;$("account").open=false;navigate("dashboard");toast("Peran diubah ke "+(role==="admin"?"Admin":"Pelapor"))};
$("reset").onclick=()=>confirmBox("Kembalikan semua data ke kondisi awal? Perubahan dalam demo ini akan dihapus.",()=>{data=seed();role="admin";$("account").open=false;navigate("dashboard");toast("Demo direset")});
$("confirm-ok").onclick=()=>{const action=confirmAction;confirmAction=null;$("confirm").close();if(action)action()};
$("confirm-close").onclick=$("confirm-cancel").onclick=()=>{$("confirm").close();confirmAction=null};
$("confirm").addEventListener("close",()=>{confirmAction=null});
window.addEventListener("hashchange",()=>{const p=location.hash.slice(1);if(p!==page)navigate(p)});
page=allowed().includes(location.hash.slice(1))?location.hash.slice(1):"dashboard";
render();refreshTable();
