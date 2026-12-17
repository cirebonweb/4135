// Validasi dokumentasi 4135. Node.js >= 20, Git, tanpa paket eksternal.
import {execFileSync} from 'node:child_process';
import {writeFileSync, lstatSync} from 'node:fs';
import path from 'node:path';

function indexCore(files, ref) {
  const specs=[["AUD","Audit-Putusan-Verzet.md",21],["HK","Bank-Hukum.md",26],["VAL","Hukum/Validasi.md",26],["PV","06-Pembuktian.md",37],["KF","Klarifikasi-Fakta.md",11]];
  const base="https://github.com/cirebonweb/4135/blob/"+ref+"/";
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const esc=s=>s.replace(/\|/g,"\\|");
  const link=(p,a,b=a)=>`[${a===b?a:a+"–"+b}](${base}${p}#L${a}${a===b?"":"-L"+b})`;
  let tables=[],rows=[],auxRows=[],blobs={};
  for(const [kind,path,min] of specs){
    const f=files[path];assert(f&&/^[a-f0-9]{40}$/.test(f.sha),"Identitas sumber: "+path);
    blobs[path]=f.sha;
    const l=f.content.split(/\r?\n/), pre=kind==="VAL"?"hk":kind.toLowerCase();
    const pattern=new RegExp(`^<a id="(${pre}-\\d+)"></a>$`);
    const a=l.flatMap((s,j)=>{let m=s.match(pattern);return m?[{j,id:m[1],n:Number(m[1].split("-")[1])}]:[]});
    const number=n=>kind==="PV"?String(n):String(n).padStart(3,"0");
    const trim=j=>{while(j>=0&&!l[j].trim())j--;return j};
    const title=j=>l[j].replace(/^#{2,3}\s+/,"").replace(/\*\*/g,"");
    const page=j=>{for(let k=j;k>=0;k--)if(/^<a id="halaman-\d+"><\/a>$/.test(l[k]))return k;return -1};
    const pageNo=j=>Number(l[j].match(/halaman-(\d+)/)[1]);
    const registers=new Map();
    if(kind==="KF")for(let j=0;j<l.length;j++){let m=l[j].match(/^\| (?:\[)?KF-(\d+)(?:\]\([^)]*\))? \| ([^|]+) \|/);if(m){let n=Number(m[1]);assert(!registers.has(n),"Duplikasi register KF-"+n);registers.set(n,{j,label:m[2].trim()})}}
    const ids=new Set();
    for(const x of a){assert(x.id===pre+"-"+number(x.n)&&!ids.has(x.n),"ID ganda/tidak baku: "+path+" "+x.id);ids.add(x.n)}
    const all=kind==="KF"?new Set([...ids,...registers.keys()]):ids;
    const max=Math.max(...all);assert(max>=min,"ID kurang: "+kind);
    for(let n=1;n<=max;n++)assert(all.has(n),"ID hilang: "+kind+"-"+number(n));
    if(kind==="KF")for(let n of ids)assert(registers.has(n),"KF tanpa register: "+n);
    let section=[],aux=[],ends=[];
    for(let z=0;z<a.length;z++){
      const {j,id,n}=a[z];const next=a[z+1]?.j??l.length;
      let h=j+1;while(h<l.length&&!l[h].trim())h++;
      assert(l[h]?.startsWith("### ")&&new RegExp(`^${kind==="VAL"?"HK":kind}-${number(n)}\\b`).test(title(h)),"Judul tidak cocok: "+id);
      let cut=next;
      for(let k=h+1;k<next;k++)if(/^## /.test(l[k])||(kind==="VAL"&&(/^(?:### |<a id=")/.test(l[k])))){cut=k;break}
      let start=j,end,detail="";
      if(kind==="PV"){
        start=page(j);const boundary=cut<l.length?page(cut):l.length;
        assert(start>=0&&boundary>start,"Batas PV: "+id);
        end=trim(boundary-1);if(l[end]==="---")end=trim(end-1);
        const pages=[];for(let k=start;k<=end;k++)if(/^<a id="halaman-\d+"><\/a>$/.test(l[k]))pages.push(pageNo(k));
        assert(pages.length&&pages.every((v,k)=>!k||v===pages[k-1]+1),"Halaman PV: "+id);
        const d=l.flatMap((s,k)=>s.includes(`<a id="daftar-${id}"></a>`)?[k+1]:[]);
        assert(d.length===1,"Daftar PV: "+id);
        detail=` | ${link(path,d[0])} | ${pages.length===1?pages[0]:pages[0]+"–"+pages.at(-1)}`;
      }else end=trim(cut-1);
      assert(start<=end&&end<l.length&&(!ends.length||start>ends.at(-1)),"Rentang bertumpuk: "+id);
      ends.push(end);
      const row=`| [${esc(title(h))}](${path}#${id})${detail} | ${link(path,start+1,end+1)} |`;
      section.push({n,row});rows.push(row);
    }
    if(kind==="KF")for(const [n,{j,label}] of registers)if(!ids.has(n)){const row=`| KF-${number(n)} — ${esc(label)} (register saja) | ${link(path,j+1)} |`;section.push({n,row});rows.push(row)}
    function headingRange(label,pattern,endPattern){
      const start=l.findIndex(s=>pattern.test(s));
      assert(start>=0,"Bagian hilang: "+path+" "+label);
      let end=l.findIndex((s,k)=>k>start&&endPattern.test(s));if(end<0)end=l.length;
      aux.push(`| ${esc(label)} | ${link(path,start+1,end)} |`);
    }
    if(kind==="AUD"){
      headingRange("Navigasi temuan hukum dan register temuan",/^## Navigasi temuan hukum/,/^## Temuan hasil/);
      headingRange("Peta konsistensi, keterikatan bukti dan posisi hakim",/^## Peta konsistensi/,/^## Format pemeriksaan/);
      headingRange("Penyelesaian operasional Formil",/^## Penyelesaian operasional audit Formil/,/^## /);
      headingRange("Penyelesaian operasional Materiil",/^## Penyelesaian operasional audit Materiil/,/^## /);
      if(l.some(s=>/^## Penilaian awal untuk Banding/.test(s)))headingRange("Penilaian awal untuk Banding — Lapis 1",/^## Penilaian awal untuk Banding/,/^## /);
      // Anchor spesialis: akses lintas temuan tanpa mengambil semua Lapis 1.
      for(const q of l.flatMap((s,j)=>/^<a id="lapis-1-(materiil|formil|hukum)-[a-e]"><\/a>$/.test(s)?[{s,j}]:[])){
        const id=q.s.match(/id="([^"]+)"/)[1];
        const end=l.findIndex((s,k)=>k>q.j&&/^<a id="lapis-1-/.test(s));
        aux.push(`| ${id} | ${link(path,q.j+1,trim((end<0?l.length:end)-1)+1)} |`);
      }
    }
    if(kind==="HK"){
      headingRange("Indeks status dan identitas hukum bersama",/^## Indeks kaidah hukum/,/^<a id="hk-001">/);
      headingRange("Kesiapan penggunaan oleh GPT Banding dan progres",/^## Kesiapan penggunaan/,/^## Status dan format/);
      headingRange("Peta fungsi norma",/^### Peta fungsi norma/,/^## /);
    }
    if(kind==="KF"){
      headingRange("Register klarifikasi (status seluruh KF)",/^## Register klarifikasi/,/^<a id="kf-\d+">/);
      for(const q of l.flatMap((s,j)=>/^<a id="kf-(007|009)-[a-z-]+"><\/a>$/.test(s)?[{s,j}]:[])){
        const id=q.s.match(/id="([^"]+)"/)[1];
        const next=l.findIndex((s,k)=>k>q.j&&(/<a id="kf-/.test(s)||/^## /.test(s)));
        aux.push("| ["+id+"]("+path+"#"+id+") | "+link(path,q.j+1,trim((next<0?l.length:next)-1)+1)+" |");
      }
    }
    if(kind==="PV"){
      const groups=l.flatMap((s,j)=>/^## \*\*[A-G]\. /.test(s)?[j]:[]);
      assert(groups.length===7,"Kelompok PV tidak lengkap");
      for(const g of groups){const first=a.find(x=>x.j>g);assert(first,"Kelompok PV tanpa lampiran");const start=page(g);let end=trim(page(first.j)-1);if(l[end]==="---")end=trim(end-1);assert(start>=0&&end>=start,"Rentang kelompok PV");aux.push(`| ${esc(title(g))} | ${link(path,start+1,end+1)} |`)}
    }
    if(kind==="VAL"){
      headingRange("Register pemeriksaan rujukan asli",/^## Register pemeriksaan rujukan asli/,/^## /);
      headingRange("Standar validasi",/^## Standar validasi/,/^## /);
      headingRange("Lingkup pemeriksaan bersama",/^### Lingkup pemeriksaan bersama/,/^<a id="hk-001">/);
      headingRange("Pemeriksaan tambahan perkawinan",/^### Pemeriksaan tambahan perkawinan/,/^<a id="sumber-khi">/);
      headingRange("Sumber dan kedudukan KHI",/^### Sumber dan kedudukan KHI/,/^<a id="hk-007">/);
      headingRange("Perubahan pedoman dalam perjalanan perkara",/^### Perubahan pedoman dalam perjalanan perkara/,/^<a id="hk-015">/);
      headingRange("Pemeriksaan amar tambahan dan kuasa",/^### Pemeriksaan amar tambahan dan kuasa/,/^<a id="hk-021">/);
      headingRange("Kontrol akhir Tahap 1",/^## Kontrol akhir Tahap 1/,/^<a id="penguatan-materiil-tahap-2">/);
      headingRange("Penguatan materiil Tahap 2",/^## Penguatan materiil Tahap 2/,/^<a id="penguatan-formil-tahap-2">/);
      headingRange("Penguatan formil Tahap 2",/^## Penguatan formil Tahap 2/,/^<a id="kontrol-argumentasi-tanpa-praduga">/);
      headingRange("Kontrol argumentasi tanpa praduga",/^## Kontrol Argumentasi tanpa praduga/,/^<a id="penyelesaian-operasional-tahap-2">/);
      headingRange("Penyelesaian operasional Tahap 2",/^## Penyelesaian operasional Tahap 2/,/^## /);
      headingRange("Pelengkapan terakhir: kekuatan hukum tetap dan konsekuensi amar",/^### Pelengkapan terakhir/,/^### /);
      headingRange("Putusan yang harus dilacak",/^### Putusan yang harus dilacak/,/^### /);
      headingRange("Titik lanjut setelah HK-025",/^### Titik lanjut setelah HK-025/,/^## /);
      headingRange("HANDOFF-WORK-HK-003-014-015-01",/^### HANDOFF-WORK-HK-003-014-015-01/,/^### /);
      headingRange("HANDOFF-WORK-HK-008-01",/^### HANDOFF-WORK-HK-008-01/,/^## /);
    }
    auxRows.push(...aux);
    tables.push(`## ${kind}\n\n`+(kind==="PV"?"Daftar/tujuan menunjukkan fungsi pengajuan; rentang lampiran mencakup seluruh lembar PV (termasuk halaman lanjutan). Judul mengikuti dokumen; perbedaan tanggal/ejaan tidak dikoreksi.\n\n| ID dan judul sumber | Daftar/tujuan (baris) | Halaman PDF | Lampiran (baris) |\n|---|---:|---:|---:|":"| ID dan judul sumber | Rentang baris snapshot |\n|---|---:|")+"\n"+section.sort((x,y)=>x.n-y.n).map(x=>x.row).join("\n")+(aux.length?"\n\nBagian pendukung (baca sesuai kebutuhan):\n\n| Bagian | Rentang baris snapshot |\n|---|---:|\n"+aux.join("\n"):""));
  }

  // IS dan File Bukti: unit berbasis anchor semantik; judul dan rentang dari sumber.
  for(const [kind,p,min] of [["IS","Info-Sidang.md",8],["File Bukti","File-Bukti.md",10]]){
    const f=files[p];assert(f&&/^[a-f0-9]{40}$/.test(f.sha),"Identitas sumber: "+p);
    blobs[p]=f.sha;
    const l=f.content.split(/\r?\n/),a=l.flatMap((s,j)=>{const m=s.match(/^<a id="([^"]+)"><\/a>$/);return m?[{j,id:m[1]}]:[]});
    assert(new Set(a.map(x=>x.id)).size===a.length,"Anchor ganda: "+p);
    if(kind==="IS")for(let n=1;n<=min;n++)assert(a.some(x=>x.id==="is-"+String(n).padStart(2,"0")),"IS hilang "+n);
    else assert(a.length>=min&&a.some(x=>x.id==="ecourt-batas-banding-2026-12-28"),"Cakupan File Bukti");
    const rs=[];
    for(const {j,id} of a){
      let h=j+1;while(h<l.length&&!l[h].trim())h++;
      const title=l[h]?.match(/^#{2,3} (.+)$/)?.[1];
      assert(title,"Judul anchor: "+p+"#"+id);
      let end=l.findIndex((s,k)=>k>h&&(/^<a id=/.test(s)||/^## /.test(s)));
      if(end<0)end=l.length;
      while(end>h+1&&!l[end-1].trim())end--;
      assert(end>h+1,"Rentang kosong "+id);
      const row="| ["+esc(title.replace(/\*\*/g,""))+"]("+p+"#"+id+") | "+link(p,j+1,end)+" |";
      rs.push(row);rows.push(row);
    }
    const aux=[];
    if(kind==="File Bukti"){
      const j=l.findIndex(s=>/^## Pemeriksaan dokumen tambahan domisili/.test(s));
      const end=l.findIndex((s,k)=>k>j&&/^<a id=/.test(s));
      assert(j>=0&&end>j,"Konteks bersama File Bukti");
      aux.push("| Konteks pemeriksaan tambahan domisili | "+link(p,j+1,end)+" |");
    }
    auxRows.push(...aux);
    tables.push("## "+kind+"\n\n| Anchor dan judul sumber | Rentang baris snapshot |\n|---|---:|\n"+rs.join("\n")+(aux.length?"\n\nBagian pendukung (baca sesuai kebutuhan):\n\n| Bagian | Rentang baris snapshot |\n|---|---:|\n"+aux.join("\n"):""));
  }

  // Status/revisi operasional di Bank Hukum; Validasi menunjuk entri/revisi yang sama.
  const bank=files["Bank-Hukum.md"].content, val=files["Hukum/Validasi.md"].content;
  const hk=bank.split(/\r?\n/), vl=val.split(/\r?\n/);
  const ids=hk.flatMap((line,i)=>{const m=line.match(/^<a id="hk-(\d+)"><\/a>$/);return m?[{id:m[1],i}]:[]});
  const vi=vl.flatMap((line,i)=>{const m=line.match(/^<a id="hk-(\d+)"><\/a>$/);return m?[{id:m[1],i}]:[]});
  assert(ids.length===vi.length&&ids.every((x,i)=>x.id===vi[i].id),"Cakupan ID HK/VAL berbeda");
  for(const {id,i} of ids){
    const m=hk.slice(i,i+8).join("\n").match(/\*\*(Siap pakai|Terbatas|Belum tervalidasi|Dalam evaluasi|Tergantikan\/tidak berlaku) · (r\d+) · /);
    assert(m,"Status/revisi HK-"+id);
    const row=hk.find(s=>s.startsWith("| [HK-"+id+"](#hk-"+id+") |"));
    assert(row&&row.includes("**"+m[1]+"** "+m[2]+" |"),"Indeks status/revisi HK-"+id);
    const j=vi.find(x=>x.id===id).i;
    assert(vl.slice(j,j+8).join("\n").includes("[HK-"+id+" "+m[2]+"](../Bank-Hukum.md#hk-"+id+")"),"Rujukan revisi VAL HK-"+id);
  }
  return {tables,rows,auxRows,blobs};
}

function checkIndex(index,files,ref) {
 const model=indexCore(files,ref);
 const errors=[];
 const actual=index.split("\n").filter(l=>/^\| (?:\[(?:AUD|HK|PV|KF)-\d+|KF-\d+ —)/.test(l)||/^\| \[[^\]]+\]\((?:Info-Sidang|File-Bukti)\.md#[^)]+\) \| \[\d/.test(l));
 if(actual.length!==model.rows.length||new Set(actual).size!==actual.length||model.rows.some(r=>!actual.includes(r)))errors.push("Baris ID/rentang indeks berbeda dari sumber snapshot; regenerasi diperlukan.");
 if(model.auxRows.some(r=>!index.split("\n").includes(r)))errors.push("Rentang pendukung tidak cocok dengan snapshot.");
 for(const [p,sha] of Object.entries(model.blobs))if(!index.includes(`| [${p}](${p}) | \`${sha}\` |`))errors.push("Blob snapshot tidak cocok: "+p);
 let count=0;
 for(const m of index.matchAll(/\]\(https:\/\/github\.com\/cirebonweb\/4135\/blob\/([0-9a-f]+)\/([^#]+)#L(\d+)(?:-L(\d+))?\)/g)){
  count++;const [,r,p,a,b=a]=m;if(r!==ref||!files[p]||+a<1||+b<+a||+b>files[p].content.split(/\r?\n/).length)errors.push("Rujukan rentang tidak valid: "+p+" "+a+"–"+b);
 }
 if(count<model.rows.length)errors.push("Rujukan rentang tidak lengkap");
 return {errors,ids:actual.length,ranges:count};
}

function checkPutusan(index,source){
 const errors=[],l=source.content.split(/\r?\n/);
 if(!index.includes("`"+source.sha+"`"))errors.push("Blob indeks Putusan Verzet tidak cocok (periksa/regenerasi manual).");
 let pages=new Set();
 for(const m of index.matchAll(/^\| \[Halaman (\d+)\]\(08-Putusan-Verzet\.md#halaman-\d+\) \| (\d+)–(\d+) \|$/gm)){
   const [,p,a,b]=m;if(pages.has(+p)||l[+a-1]!==`<a id="halaman-${p}"></a>`||+b<+a||+b>l.length||!(+p===65?l.slice(+a-1,+b).some(s=>s.includes("Halaman 65 dari 65"))&&+b===l.findLastIndex(s=>s.trim())+1:l[+b-1]?.includes(`Halaman ${p} dari`)))errors.push("Rentang halaman putusan: "+p);
   pages.add(+p);
 }
 if(pages.size!==65)errors.push("Jumlah halaman indeks putusan bukan 65.");
 return errors;
}


function putusanRows(index){
  return index.split(/\r?\n/).flatMap((line,j)=>{
    const m=line.match(/^\| \[((?:PH|AM)-\d+)\]\(08-Putusan-Verzet\.md#([^)]*)\)(?: <a id="([^"]+)"><\/a>)? \|/);
    if(!m)return [];
    const c=line.split(" | ");
    const range=c[3]?.match(/^(\d+)–(\d+)$/),page=c[2]?.match(/^(\d+)(?:–(\d+))?$/);
    return [{id:m[1],target:m[2],anchor:m[3],j:j+1,a:+(range?.[1]??0),b:+(range?.[2]??0),page:+(page?.[1]??0),lastPage:+(page?.[2]??page?.[1]??0),args:[...new Set([...c[6].matchAll(/\[?(ARG-\d+)\]?/g)].map(x=>x[1]))],cells:c}];
  });
}
function compactRanges(nums){
  const runs=[];
  for(const n of nums){const prev=runs.at(-1);if(prev&&prev[1]+1===n)prev[1]=n;else runs.push([n,n]);}
  return runs.map(([a,b])=>a===b?String(a):a+"–"+b).join(", ");
}
function argNav(index){
  const rows=putusanRows(index),argIds=[...new Set(rows.flatMap(r=>r.args))].sort();
  return [
    "| ARG | Unit terkait (tautan ke baris peta) | Baris MD peta ini |",
    "|---|---|---|",
    ...argIds.map(id=>{
      const units=rows.filter(r=>r.args.includes(id));
      return "| ["+id+"](09-Kerangka.md#"+id.toLowerCase()+") | "+units.map(r=>"["+r.id+"](#map-"+r.id.toLowerCase()+")").join(" · ")+" | "+compactRanges(units.map(r=>r.j))+" |";
    })
  ].join("\n");
}
function checkPutusanUnits(index,source,pv,kerangka){
  const errors=[],l=source.content.split(/\r?\n/),rows=putusanRows(index);
  const ids=[...l.flatMap((s,j)=>[...s.matchAll(/<a id="((?:ph|am)-\d+)"><\/a>/g)].map(m=>({id:m[1].toUpperCase(),j:j+1})))];
  const expected=[...Array.from({length:63},(_,i)=>"PH-"+String(i+1).padStart(3,"0")),...Array.from({length:6},(_,i)=>"AM-"+String(i+1).padStart(2,"0"))];
  if(ids.length!==expected.length||rows.length!==expected.length||expected.some((id,i)=>id!==ids[i]?.id||id!==rows[i]?.id))errors.push("Cakupan/urutan PH/AM berbeda");
  const pageAt=n=>{for(let i=n-1;i>=0;i--){const m=l[i]?.match(/^<a id="halaman-(\d+)"><\/a>$/);if(m)return +m[1]}return 0};
  const kIds=new Set([...kerangka.content.matchAll(/<a id="(arg-\d+)"><\/a>/g)].map(x=>x[1].toUpperCase()));
  const selections=new Set(["Wajib","Pendukung","Internal","Tidak digunakan","Belum dinilai"]);
  for(const [i,r] of rows.entries()){
    const next=ids[i+1]?.j??l.length+1;
    if(r.anchor!=="map-"+r.id.toLowerCase()||r.target!==r.id.toLowerCase()||r.a!==ids[i]?.j||r.a>r.b||r.b>=next||!l[r.b-1]?.trim()||pageAt(r.a)!==r.page||pageAt(r.b)!==r.lastPage)errors.push("Rentang/anchor/halaman unit: "+r.id);
    if(r.args.some(x=>!kIds.has(x)))errors.push("ARG tidak ditemukan: "+r.id);
    const status=r.cells[8]?.replace(/\*\*/g,"").split(" — ")[0];
    if(!selections.has(status))errors.push("Seleksi tidak dikenal: "+r.id);
  }
  if(!/^\| \[PH-010\].*\| \*\*Wajib\*\* —/m.test(index))errors.push("Arahan PH-010 wajib hilang");
  if(rows.filter(r=>r.id.startsWith("AM-")).some(r=>!r.cells[8]?.startsWith("**Wajib**")))errors.push("Sikap seluruh AM wajib");
  const nav=index.match(/<!-- ARG-NAV:BEGIN -->\n([\s\S]*?)\n<!-- ARG-NAV:END -->/)?.[1];
  if(nav!==argNav(index))errors.push("Navigasi balik ARG berbeda; hasilkan ulang dari peta PH/AM");
  // Pemetaan PV/PL/T: rentang putusan, bukan salinan rentang 06.
  const pvl=pv.content.split(/\r?\n/),pvRows=index.split(/\r?\n/).filter(s=>/^\| \[PV-\d+:/.test(s));
  const pvIds=pvl.flatMap(s=>[...s.matchAll(/<a id="pv-(\d+)"><\/a>/g)].map(m=>+m[1]));
  if(pvRows.length!==37||pvIds.length!==37)errors.push("Cakupan PV/PL/T bukan 37");
  for(const [j,r] of pvRows.entries()){
    const m=r.match(/^\| \[PV-(\d+):[^\n]*?\]\(06-Pembuktian\.md#pv-(\d+)\) \| \[PL\/T-(\d+)\]\(08-Putusan-Verzet\.md#bukti-plt-(\d+)\) \(hal\. (\d+)\) \| (\d+)–(\d+) \|/);
    if(!m){errors.push("Format peta PV: "+(j+1));continue;}
    const [n,pn,q,qn,pg,a,b]=m.slice(1).map(Number);
    if([n,pn,q,qn,pvIds[j]].some(x=>x!==j+1)||a>b||b>l.length||!l.slice(a-1,b).some(s=>s.includes('<a id="bukti-plt-'+n+'"></a>'))||pageAt(a)!==pg)errors.push("Peta PV/PL/T: "+n);
    const cells=r.split(" | ");
    for(const match of cells[3].matchAll(/\]\(08-Putusan-Verzet\.md#([^)]*)\) \((\d+)–(\d+)\)/g)){
      const [,anchor,first,last]=match;
      if(+first>+last||+last>l.length||!l.slice(+first-1,+last).some(s=>s.includes('<a id="'+anchor+'"></a>')))errors.push("Rentang pertimbangan PV-"+n+": "+anchor);
    }
  }
  return errors;
}
function checkDedup(index,files){
  const errors=[],rows=index.split(/\r?\n/).filter(s=>/^\| \[0[28]-.*\(baris \d+\)/.test(s));
  const identities=new Map([...index.matchAll(/^\| \[([^\]]+\.md)\]\([^)]+\) \| \x60([a-f0-9]{40})\x60 \|$/gm)].map(m=>[m[1],m[2]]));
  const archive="0c3ae6b9c70b1f32653bb1c2ecc3113bf7e610a5";
  for(const [p,f] of Object.entries(files))if(identities.get(p)!==f.sha)errors.push("Blob deduplikasi tidak cocok: "+p);
  const seen=new Set();
  for(const r of rows){
    const cells=r.split(" | ");
    const dest=cells[0].match(/\]\(([^)#]+)#([^)]*)\) \(baris (\d+)\)/);
    const src=cells[2]?.match(/\]\(([^)#]+)#([^)]*)\) \((\d+)–(\d+)\)/);
    const arc=cells[4]?.match(/https:\/\/github\.com\/cirebonweb\/4135\/blob\/([a-f0-9]{40})\/([^#]+)#L(\d+)(?:-L(\d+))?/);
    if(!dest||!src||!arc){errors.push("Format pemetaan deduplikasi: "+r.slice(0,80));continue;}
    const [,dp,da,n]=dest,[,sp,sa,a,b]=src;
    const dl=files[dp]?.content.split(/\r?\n/),sl=files[sp]?.content.split(/\r?\n/),line=dl?.[+n-1]??"";
    const key=dp+":"+n;
    const url=arc[0],equiv=url.replace(/#L(\d+)-L\1$/,"#L$1");
    const srcAnchor=sl?.some(s=>s.includes('<a id="'+sa+'"></a>'));
    const destPage=dl?.findIndex(s=>s.includes('<a id="'+da+'"></a>'))??-1;
    const nextPage=dl?.findIndex((s,i)=>i>destPage&&/^<a id="halaman-\d+"><\/a>$/.test(s))??-1;
    if(seen.has(key)||!dl||!sl||destPage<0||+n<=destPage||(nextPage>=0&&+n>nextPage)||!line.includes("Rujukan dokumentasi")||!line.includes("]("+sp+"#"+sa+") (baris "+a+"–"+b+")")||(!line.includes(url)&&!line.includes(equiv))||!srcAnchor||+a<1||+b<+a||+b>sl.length||arc[1]!==archive||arc[2]!==dp)errors.push("Rujukan deduplikasi: "+key);
    seen.add(key);
  }
  if(rows.length!==39||seen.size!==39)errors.push("Cakupan deduplikasi bukan 39 rujukan");
  return errors;
}

const INDEX='Indeks-Pembacaan-Parsial.md';
const SOURCE=['Audit-Putusan-Verzet.md','Bank-Hukum.md','Hukum/Validasi.md','06-Pembuktian.md','Klarifikasi-Fakta.md','Info-Sidang.md','File-Bukti.md'];
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trimEnd();
const root=git('rev-parse','--show-toplevel');
process.chdir(root);
const head=git('rev-parse','HEAD');
const mode=process.argv[2]||'--check';
if(!['--check','--strict','--regenerate'].includes(mode)||process.argv.length>3)throw Error('Gunakan --check, --strict atau --regenerate');
const read=(ref,p)=>({sha:git('rev-parse',ref+':'+p),content:execFileSync('git',['show',ref+':'+p],{encoding:'utf8',maxBuffer:32*1024*1024})});
const load=ref=>Object.fromEntries(SOURCE.map(p=>[p,read(ref,p)]));
const current=load(head);
const index=read(head,INDEX).content;
const snap=index.match(/\*\*Snapshot sumber:\*\* \[\x60([a-f0-9]{40})\x60\]/)?.[1];
if(!snap)throw Error('Identitas commit snapshot tidak ditemukan');
const stale=SOURCE.filter(p=>!index.includes('\x60'+current[p].sha+'\x60'));
if(mode==='--regenerate'){
  // Hanya regenerasi dari sumber HEAD; jangan menimpa perubahan lokal pada indeks/sumber.
  if(git('status','--porcelain','--',INDEX,...SOURCE))throw Error('Commit atau amankan perubahan lokal indeks/sumber dahulu.');
  if(!lstatSync(INDEX).isFile())throw Error('Indeks bukan file reguler.');
  if(!stale.length&&!checkIndex(index,current,snap).errors.length){console.log('Indeks sudah sesuai HEAD; tidak diubah.');process.exit(0)}
  const model=indexCore(current,head);
  const start=index.indexOf('\n## AUD\n'),end=index.indexOf('\n## Pemeliharaan\n');
  if(start<0||end<=start)throw Error('Struktur indeks berubah; tinjau manual.');
  let prefix=index.slice(0,start).replace(snap,head).replace('/tree/'+snap,'/tree/'+head);
  // Tanggal deterministik dari commit sumber, bukan waktu eksekusi.
  const date=new Intl.DateTimeFormat('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'}).format(new Date(git('show','-s','--format=%cI',head)));
  prefix=prefix.replace(/ · [^\n]+? WIB\. Rentang/,' · '+date+' WIB. Rentang');
  for(const p of SOURCE){const old=prefix.match(new RegExp('\\| \\['+p.replaceAll('.','\\.')+'\\]\\([^)]*\\) \\| \\x60([a-f0-9]{40})\\x60 \\|'))?.[1];if(!old)throw Error('Baris blob tidak ditemukan: '+p);prefix=prefix.replace(old,current[p].sha)}
  const result=prefix+'\n'+model.tables.join('\n\n')+'\n'+index.slice(end);
  const check=checkIndex(result,current,head);if(check.errors.length)throw Error(check.errors.join('\n'));
  writeFileSync(INDEX,result,'utf8');console.log('Indeks diregenerasi: '+check.ids+' ID. Tinjau diff dan commit manual.');process.exit(0)
}
const errors=[],warnings=[];
const snapshot=load(snap);
const checked=checkIndex(index,snapshot,snap);errors.push(...checked.errors);
if(stale.length)warnings.push('Indeks snapshot tertinggal: '+stale.join(', ')+'. Jalankan --regenerate setelah commit sumber.');
const putusanIndex=read(head,'Indeks-Putusan-Verzet.md').content;
const putusan=read(head,'08-Putusan-Verzet.md');
errors.push(...checkPutusan(putusanIndex,putusan));
errors.push(...checkPutusanUnits(putusanIndex,putusan,current['06-Pembuktian.md'],read(head,'09-Kerangka.md')));
const dedupPaths=["01-Gugatan.md","02-Putusan-Verstek.md","03-Verzet.md","04-Replik.md","05-Duplik.md","08-Putusan-Verzet.md"];
errors.push(...checkDedup(read(head,'Indeks-Duplikasi.md').content,Object.fromEntries(dedupPaths.map(p=>[p,read(head,p)]))));
const tracked=new Set(git('ls-tree','-r','--name-only',head).split('\n'));
const md=new Map([...tracked].filter(p=>/\.md$/i.test(p)).map(p=>[p,read(head,p).content]));
function anchors(content){
 const ids=new Set(),explicit=new Set(),duplicates=[],counts=new Map();
 let fence=null;
 for(const l of content.split(/\r?\n/)){
   const f=l.match(/^\s{0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1][0];else if(fence===f[1][0])fence=null;continue}if(fence)continue;
   for(const m of l.matchAll(/<a\s+(?:id|name)=["']([^"']+)["']/g)){if(explicit.has(m[1]))duplicates.push(m[1]);explicit.add(m[1]);ids.add(m[1])}
   const h=l.match(/^#{1,6}\s+(.+)$/);if(h){const slug=h[1].replace(/\s+#+\s*$/,'').replace(/<[^>]+>/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,'').replace(/ /g,'-');let n=counts.get(slug)||0;counts.set(slug,n+1);ids.add(slug+(n?'-'+n:''))}
 }
 return {ids,duplicates};
}
const map=new Map([...md].map(([p,c])=>[p,anchors(c)]));
let links=0;
for(const [p,c] of md){
 for(const id of map.get(p).duplicates)errors.push('Anchor eksplisit ganda: '+p+' #'+id);
 let fence=null;
 for(const [i,l] of c.split(/\r?\n/).entries()){
  const f=l.match(/^\s{0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1][0];else if(fence===f[1][0])fence=null;continue}if(fence)continue;
  for(const m of l.matchAll(/\]\(([^)\s]+)\)/g)){
   const u=m[1];if(/^[a-z][a-z0-9+.-]*:|^\/\//i.test(u))continue;
   let [file,frag]=u.split('#');let target;
   try{target=file?path.posix.normalize(path.posix.join(path.posix.dirname(p),decodeURIComponent(file))):p;frag=frag?decodeURIComponent(frag):''}catch{warnings.push('URL tidak dapat dibaca: '+p+':'+(i+1));continue}
   links++;
   if(!tracked.has(target)&&![...tracked].some(t=>t.startsWith(target+'/'))){warnings.push('Rujukan lokal tidak ditemukan: '+p+':'+(i+1)+' -> '+target);continue}
   if(frag&&map.has(target)&&!map.get(target).ids.has(frag)&&!/^L\d+(?:-L\d+)?$/.test(frag))warnings.push('Anchor perlu ditinjau: '+p+':'+(i+1)+' -> '+target+'#'+frag);
  }
 }
}
console.log('Dokumen Markdown: '+md.size+'; rujukan lokal: '+links+'; indeks: '+checked.ids+' ID, '+checked.ranges+' rentang.');
for(const w of warnings)console.log('WARNING: '+w);
for(const e of errors)console.error('ERROR: '+e);
console.log('Hasil: '+errors.length+' error struktural, '+warnings.length+' peringatan.');
if(errors.length||(mode==='--strict'&&warnings.length))process.exitCode=1;
