(() => {
  const search = document.getElementById("historySearch");
  const rows = [...document.querySelectorAll(".history-row")];
  const count = document.getElementById("visibleRecords");
  const filters = [...document.querySelectorAll("[data-filter]")];
  let currentFilter = "all";
  const lang = () => window.getPlantLang?.() || "ar";
  const score = (v) => { const n=parseFloat(String(v||"0").replace("%","")); return Number.isFinite(n)?n:0; };
  function parseDiagnosis(value) {
    const cleaned = String(value||"").trim().replace(/^نبتة\s+/u,"").replace(/^نبات\s+/u,"").replace(/^Plant\s+/i,"").trim();
    if (cleaned.includes("___")) { const p=cleaned.split("___"); return {plant:p[0].replaceAll("_"," ").trim()||"—",condition:p.slice(1).join(" ").replaceAll("_"," ").trim()||"—"}; }
    const p=cleaned.split(/\s*[-–—]\s*/); if(p.length>=2) return {plant:p[0].trim()||"—",condition:p.slice(1).join(" - ").trim()||"—"};
    return {plant:cleaned||"—",condition:lang()==="ar"?"النتيجة المسجلة":"Recorded result"};
  }
  function band(v) { if(v>=90)return{label:lang()==="ar"?"عالية جدًا":"Very high",cls:"very-high"}; if(v>=80)return{label:lang()==="ar"?"عالية":"High",cls:"high"}; if(v>=65)return{label:lang()==="ar"?"متوسطة":"Medium",cls:"medium"}; return{label:lang()==="ar"?"تحتاج مراجعة":"Needs review",cls:"review"}; }
  function hydrate() {
    rows.forEach((row) => {
      const parsed=parseDiagnosis(row.dataset.diagnosis), value=score(row.dataset.confidence), b=band(value);
      row.querySelector("[data-plant-target]").textContent=`🌿 ${parsed.plant}`;
      row.querySelector("[data-condition-target]").textContent=parsed.condition;
      const target=row.querySelector("[data-reliability-target]"); target.className=`history-reliability ${b.cls}`; target.querySelector("strong").textContent=b.label; target.querySelector("small").textContent=`${lang()==="ar"?"درجة النموذج":"Model score"} ${value.toFixed(1)}%`;
      row.dataset.score=String(value); row.dataset.search=`${row.dataset.image||""} ${parsed.plant} ${parsed.condition}`.toLowerCase();
    });
  }
  function apply() {
    const q=(search?.value||"").trim().toLowerCase(); let visible=0;
    rows.forEach((row)=>{const s=Number(row.dataset.score||0), qok=!q||row.dataset.search.includes(q), fok=currentFilter==="all"||(currentFilter==="high"&&s>=80)||(currentFilter==="review"&&s<65); const show=qok&&fok; row.style.display=show?"":"none"; if(show)visible++;});
    if(count)count.textContent=visible;
  }
  hydrate(); apply();
  search?.addEventListener("input",apply);
  filters.forEach((b)=>b.addEventListener("click",()=>{currentFilter=b.dataset.filter||"all";filters.forEach(x=>x.classList.toggle("active",x===b));apply();}));
  document.querySelectorAll(".delete-record").forEach((a)=>a.addEventListener("click",e=>{if(!confirm(lang()==="ar"?"هل تريد حذف هذا السجل نهائيًا؟":"Delete this record permanently?"))e.preventDefault();}));
  window.addEventListener("plant:language",()=>{hydrate();apply();});
})();
