const plans={
a:[
["Kettlebell deadlift","3 sets · 8–12 reps","Hinge at the hips and lift from the floor with a neutral back.","90–120 sec"],
["Single-arm floor press","3 sets · 6–10 each side","Lie on the floor; press smoothly and keep the wrist stacked.","90 sec"],
["Supported single-arm row","3 sets · 8–12 each side","Brace one hand on a sturdy support and pull your elbow towards your hip.","60–90 sec"],
["Glute bridge","2–3 sets · 10–15 reps","Squeeze your glutes at the top without arching your lower back.","60 sec"],
["Dead bug","2 sets · 6–10 each side","Move slowly; keep your lower back gently supported.","45–60 sec"]
],
b:[
["Kettlebell Romanian deadlift","3 sets · 8–12 reps","Push hips back with a soft knee bend; keep the bell close.","90–120 sec"],
["Incline push-up","3 sets · 6–12 reps","Use a stable counter or bench; keep a straight body line.","60–90 sec"],
["Supported single-arm row","3 sets · 8–12 each side","Brace on a stable support; avoid twisting your torso.","60–90 sec"],
["Chair sit-to-stand","2 sets · 6–10 reps","Use a stable chair and a comfortable range. Skip if it irritates your knees.","90 sec"],
["Bird dog","2 sets · 6–10 each side","Reach opposite arm and leg; keep hips level.","45–60 sec"],
["Suitcase hold or march","2 sets · 15–30 seconds each side","Hold the bell by your side; stay tall. March slowly only if comfortable.","60 sec"]
]
};
const descriptions={
"Kettlebell deadlift":"Set the bell between your feet. Push your hips back, bend your knees enough to reach the handle, brace, then stand by driving the floor away. Lower with control.",
"Single-arm floor press":"Lie on your back with knees bent. Keep your wrist stacked over your elbow and press the kettlebell vertically without twisting. Use a safe two-hand setup to get into position.",
"Supported single-arm row":"Support your free hand on a sturdy bench or chair. Keep your back steady, pull the bell towards your hip, then lower slowly without shrugging or rotating.",
"Glute bridge":"Lie on your back with feet planted. Brace gently, squeeze your glutes and lift your hips until shoulders, hips and knees align. Lower slowly without arching your lower back.",
"Dead bug":"Lie on your back with arms up and knees bent. Slowly extend the opposite arm and leg only as far as you can while keeping your lower back gently controlled. Alternate sides.",
"Kettlebell Romanian deadlift":"Stand tall holding the bell close to your thighs. Soften your knees, push your hips backwards and lower the bell along your legs until you feel hamstring tension. Drive hips forward to stand.",
"Incline push-up":"Place hands on a stable, non-slip raised surface. Keep your head, hips and heels in a straight line. Lower your chest towards the surface, then press away.",
"Chair sit-to-stand":"Sit near the front of a stable chair with feet planted. Lean forward slightly and stand using a comfortable range, then sit down slowly. Skip it if it irritates your knees.",
"Bird dog":"Start on hands and knees. Brace gently, reach one arm forwards and the opposite leg backwards, pause without twisting your hips, then return and change sides.",
"Suitcase hold or march":"Stand tall with the kettlebell by one side. Keep shoulders level and resist leaning. Hold still, or slowly lift alternate knees if marching feels comfortable."
};
const illustrations={
"Kettlebell deadlift":`<circle cx="68" cy="45" r="13" class="head"/><path d="M77 60 L102 88 L119 112 M102 88 L77 108 L70 132 M119 112 L139 132 M77 108 L55 132" class="body"/><path d="M102 88 L86 112 L85 130" class="limb"/><path d="M86 130 Q86 137 95 137" class="bell"/><circle cx="244" cy="42" r="13" class="head"/><path d="M244 57 L244 96 L230 130 M244 96 L264 130 M244 75 L221 99 L215 126 M244 75 L264 99" class="body"/><path d="M215 126 Q215 135 224 135" class="bell"/><path d="M158 86 L187 86 M178 77 L188 86 L178 95" class="arrow"/>`,
"Single-arm floor press":`<path d="M35 132 H286" class="ground"/><circle cx="68" cy="105" r="12" class="head"/><path d="M82 110 L142 116 L170 132 M110 114 L92 91 L65 91 M142 116 L162 92 L184 92" class="body"/><path d="M65 91 L65 56 L65 42" class="limb"/><path d="M55 42 Q65 32 75 42 L75 57 Q65 67 55 57Z" class="bell"/><circle cx="230" cy="105" r="12" class="head"/><path d="M216 110 L164 116 L142 132 M190 114 L215 88 L240 78 M164 116 L145 93 L126 93" class="body"/><path d="M240 78 L240 42" class="limb"/><path d="M230 35 Q240 25 250 35 L250 50 Q240 60 230 50Z" class="bell"/><path d="M188 52 L205 52 M197 43 L207 52 L197 61" class="arrow"/>`,
"Supported single-arm row":`<path d="M165 112 H286 M184 112 V137 M270 112 V137" class="ground"/><circle cx="62" cy="42" r="12" class="head"/><path d="M74 54 L112 83 L152 105 L190 105 M112 83 L88 112 L74 132 M152 105 L160 130" class="body"/><path d="M135 94 L116 120 L114 133" class="limb"/><path d="M106 133 Q116 124 126 133 L126 145 Q116 153 106 145Z" class="bell"/><path d="M190 105 L190 132 M190 132 H286" class="ground"/><path d="M151 60 L167 60 M159 51 L169 60 L159 69" class="arrow"/>`,
"Glute bridge":`<path d="M28 132 H292" class="ground"/><circle cx="58" cy="112" r="11" class="head"/><path d="M70 115 L118 118 L164 130 L195 130 M118 118 L147 96 L190 96 L214 130" class="body"/><path d="M147 96 L147 75 L170 75" class="limb"/><path d="M150 78 L150 55" class="arrow"/><path d="M145 62 L150 53 L155 62" class="arrow"/><circle cx="235" cy="112" r="11" class="head"/><path d="M247 115 L224 89 L180 89 L153 130 M224 89 L258 104 L274 130" class="body"/><path d="M180 89 L180 68" class="limb"/>`,
"Dead bug":`<path d="M25 132 H295" class="ground"/><circle cx="65" cy="111" r="11" class="head"/><path d="M78 115 L128 119 L165 130 M104 117 L92 88 L70 76 M128 119 L155 95 L177 85 M165 130 L185 105 L205 98" class="body"/><path d="M92 88 L83 60" class="limb"/><circle cx="245" cy="111" r="11" class="head"/><path d="M232 115 L190 119 L165 130 M210 117 L220 88 L245 75 M190 119 L166 92 L144 78 M165 130 L138 105 L115 99" class="body"/><path d="M220 88 L232 58" class="limb"/><path d="M142 46 L160 46 M151 37 L161 46 L151 55" class="arrow"/>`,
"Kettlebell Romanian deadlift":`<circle cx="66" cy="40" r="12" class="head"/><path d="M66 54 L66 96 L54 132 M66 96 L88 132 M66 72 L45 96 L42 126 M66 72 L89 96" class="body"/><path d="M42 126 Q42 136 52 136" class="bell"/><circle cx="235" cy="42" r="12" class="head"/><path d="M225 56 L196 87 L180 118 L202 132 M196 87 L229 102 L253 132 M196 87 L176 108 L160 128 M196 87 L217 110 L228 130" class="body"/><path d="M160 128 Q160 138 170 138" class="bell"/><path d="M128 75 L151 75 M142 66 L152 75 L142 84" class="arrow"/>`,
"Incline push-up":`<path d="M174 104 H292 V137 M190 104 V137" class="ground"/><circle cx="48" cy="50" r="11" class="head"/><path d="M60 56 L115 82 L170 104 M115 82 L98 112 L87 132 M170 104 L190 104" class="body"/><path d="M174 104 L174 132" class="limb"/><circle cx="48" cy="76" r="11" class="head" opacity=".35"/><path d="M60 82 L115 104 L170 115" class="body" opacity=".35"/><path d="M218 50 L218 75 M209 66 L218 76 L227 66" class="arrow"/>`,
"Chair sit-to-stand":`<path d="M45 132 H285" class="ground"/><path d="M60 92 H118 V132 M60 92 V132 M60 92 H118" class="ground"/><circle cx="85" cy="39" r="12" class="head"/><path d="M85 53 L85 83 L112 93 L126 112 L112 132 M85 83 L68 105 L68 132" class="body"/><circle cx="230" cy="39" r="12" class="head"/><path d="M230 53 L230 92 L215 132 M230 92 L250 132 M230 68 L211 87 M230 68 L250 87" class="body"/><path d="M150 82 L183 82 M174 73 L184 82 L174 91" class="arrow"/>`,
"Bird dog":`<path d="M28 132 H292" class="ground"/><circle cx="73" cy="70" r="11" class="head"/><path d="M84 77 L127 91 L160 115 L181 132 M127 91 L116 119 L110 132 M160 115 L185 92 L205 82" class="body"/><path d="M185 92 L218 70 M160 115 L191 132" class="limb"/><path d="M205 50 L225 50 M216 41 L226 50 L216 59" class="arrow"/>`,
"Suitcase hold or march":`<circle cx="102" cy="37" r="12" class="head"/><path d="M102 51 L102 93 L88 132 M102 93 L118 132 M102 65 L84 92 L80 126 M102 65 L123 91" class="body"/><path d="M80 126 Q80 136 90 136Z" class="bell"/><circle cx="230" cy="37" r="12" class="head"/><path d="M230 51 L230 91 L215 132 M230 91 L252 106 L263 132 M230 65 L211 90 L207 126 M230 65 L249 90" class="body"/><path d="M207 126 Q207 136 217 136Z" class="bell"/><path d="M160 74 L184 74 M175 65 L185 74 L175 83" class="arrow"/>`
};
function exerciseArt(name){
const inner=illustrations[name]||illustrations["Kettlebell deadlift"];
return '<svg class="exercise-art" viewBox="0 0 320 160" role="img" aria-label="Illustration showing '+name+' movement"><defs><style>.head{fill:#f0c4a4;stroke:#18304f;stroke-width:3}.body,.limb{fill:none;stroke:#18304f;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}.ground{fill:none;stroke:#b6c4d8;stroke-width:4;stroke-linecap:round}.bell{fill:#2463eb;stroke:#18304f;stroke-width:3}.arrow{fill:none;stroke:#2463eb;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}</style></defs><rect x="1" y="1" width="318" height="158" rx="14" fill="#f1f4fa"/><path d="M15 140 H305" class="ground"/>'+inner+'</svg>';
}
const allExercises=Object.values(plans).flat().filter((e,i,a)=>a.findIndex(x=>x[0]===e[0])===i);
const $=s=>document.querySelector(s);
const store={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function renderPlan(key){$("#workout-"+key).innerHTML=plans[key].map((e,i)=>'<div class="exercise-row"><span class="num">'+String(i+1).padStart(2,"0")+'</span><div class="ex-info"><strong>'+e[0]+'</strong><small>'+e[1]+' · Rest '+e[3]+'</small></div></div>').join("");}
renderPlan("a");renderPlan("b");
$("#library-list").innerHTML=allExercises.map(e=>'<details class="library-item" open><summary>'+e[0]+'</summary><div class="library-content">'+exerciseArt(e[0])+'<p>'+descriptions[e[0]]+'</p><p class="technique-cue"><b>Remember:</b> use a controlled pace, keep the movement comfortable and stop if you feel sharp or worsening pain.</p></div></details>').join("");
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));btn.classList.add("active");$("#"+btn.dataset.tab).classList.add("active");}));
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
let sessions=store.get("hf-sessions",[]),measurements=store.get("hf-measurements",[]);
function monday(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x;}
function renderLogs(){sessions.sort((a,b)=>b.date.localeCompare(a.date));$("#session-count").textContent=sessions.length;const start=monday(new Date()).toISOString().slice(0,10);$("#week-count").textContent=sessions.filter(s=>s.date>=start).length+" / 3";$("#log-list").innerHTML=sessions.length?sessions.slice(0,12).map(s=>'<div class="log-item"><div><strong>Workout '+s.workout+' · '+s.feel+'</strong><small>'+s.date+(s.notes?' · '+s.notes.replace(/[<>&]/g,''):'')+'</small></div><span>COMPLETED</span></div>').join(""):'<p class="empty">No sessions logged yet. Your first entry starts the streak.</p>';}
$("#log-date").value=new Date().toISOString().slice(0,10);
$("#log-form").addEventListener("submit",e=>{e.preventDefault();sessions.push({workout:$("#log-workout").value,date:$("#log-date").value,feel:$("#log-feel").value,notes:$("#log-notes").value});store.set("hf-sessions",sessions);$("#log-notes").value="";renderLogs();toast("Session saved on this device");});
$("#save-measure").addEventListener("click",()=>{const w=$("#weight-input").value,wa=$("#waist-input").value;if(!w&&!wa){toast("Enter a weight or waist measurement");return;}measurements.push({date:new Date().toISOString().slice(0,10),weight:w||"",waist:wa||""});store.set("hf-measurements",measurements);$("#weight-input").value="";$("#waist-input").value="";toast("Measurement saved on this device");});
$("#clear-logs").addEventListener("click",()=>{if(confirm("Clear all workout session logs from this browser?")){sessions=[];store.set("hf-sessions",sessions);renderLogs();toast("Logs cleared");}});
$("#export-data").addEventListener("click",()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({sessions,measurements},null,2)],{type:"application/json"}));a.download="fitness-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
$("#import-data").addEventListener("click",()=>$("#import-file").click());
// Imported values reach innerHTML, so only known shapes get through.
const isDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d),isText=v=>typeof v==="string";
const validSession=s=>s&&["A","B"].includes(s.workout)&&isDate(s.date)&&["Good","Okay","Hard"].includes(s.feel)&&isText(s.notes);
const validMeasurement=m=>m&&isDate(m.date)&&isText(m.weight)&&isText(m.waist);
// Merge, never replace: importing an old backup must not delete newer entries.
const merge=(have,add)=>{const seen=new Set(have.map(x=>JSON.stringify(x)));return have.concat(add.filter(x=>!seen.has(JSON.stringify(x))));};
$("#import-file").addEventListener("change",async e=>{const file=e.target.files[0];e.target.value="";if(!file)return;let data;try{data=JSON.parse(await file.text());}catch{}if(!data||!Array.isArray(data.sessions)||!Array.isArray(data.measurements)||!data.sessions.every(validSession)||!data.measurements.every(validMeasurement)){toast("Not a valid backup file");return;}sessions=merge(sessions,data.sessions.map(({workout,date,feel,notes})=>({workout,date,feel,notes})));measurements=merge(measurements,data.measurements.map(({date,weight,waist})=>({date,weight,waist})));store.set("hf-sessions",sessions);store.set("hf-measurements",measurements);renderLogs();toast("Backup imported");});
document.querySelectorAll(".start-session").forEach(b=>b.addEventListener("click",()=>{const key=b.dataset.workout;$("#log-workout").value=key.toUpperCase();document.querySelector('[data-tab="progress"]').click();$("#log-form").scrollIntoView({behavior:"smooth",block:"center"});}));
renderLogs();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
