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
// photo: file stem in img/; order: which of its two photos illustrates each step.
const guides={
"Kettlebell deadlift":{photo:"deadlift",order:[0,1,0],steps:["Stand with the bell between your feet. Push your hips back, bend your knees and grip the handle with a flat back.","Brace, drive the floor away and stand tall with your arms straight.","Push your hips back and lower the bell to the floor with control."]},
"Single-arm floor press":{photo:"floor-press",order:[0,1,0],steps:["Lie with your upper arm on the floor and wrist stacked over elbow. Use both hands to get the bell into place.","Press straight up without twisting.","Lower slowly until your upper arm touches the floor."]},
"Supported single-arm row":{photo:"row",order:[0,1,0],note:"Shown with a dumbbell; use your kettlebell the same way.",steps:["Support your free hand on a sturdy bench or chair, back flat and working arm straight.","Pull your elbow towards your hip without rotating.","Lower slowly without shrugging."]},
"Glute bridge":{photo:"glute-bridge",order:[0,1,0],steps:["Lie on your back with knees bent and feet planted.","Squeeze your glutes and lift until shoulders, hips and knees line up.","Lower slowly without arching your lower back."]},
"Dead bug":{photo:"dead-bug",order:[0,1,0],steps:["Lie on your back with arms up and knees bent.","Slowly extend one leg and the opposite arm, keeping your lower back gently down.","Return to the start and change sides."]},
"Kettlebell Romanian deadlift":{photo:"rdl",order:[0,1,0],note:"Shown with dumbbells; hold your kettlebell in both hands.",steps:["Stand tall with the weight close to your thighs and knees soft.","Push your hips back and lower along your legs until your hamstrings stretch.","Drive your hips forward to stand."]},
"Incline push-up":{photo:"incline-pushup",order:[1,0,1],steps:["Place your hands on a stable raised surface, body in a straight line.","Lower your chest towards the surface.","Press away until your arms are straight."]},
"Chair sit-to-stand":{photo:"sit-to-stand",order:[1,0,1],note:"Shown holding dumbbells; do yours without weight, on a stable chair.",steps:["Sit near the front of the chair with feet planted.","Lean forward slightly and stand up.","Sit back down slowly. Skip it if it irritates your knees."]},
"Bird dog":{photo:"bird-dog",order:[0,1,0],note:"Photos show a row variation with a dumbbell. For the plain bird dog, reach one arm forward instead of rowing.",steps:["Start on hands and knees with your back flat.","Reach one arm forwards and the opposite leg back without twisting your hips.","Return slowly and change sides."]},
"Suitcase hold or march":{photo:"suitcase",order:[0],note:"The position stays the same throughout, so there is one picture.",steps:["Stand tall with the bell by one side.","Keep your shoulders level and resist leaning.","Hold still, or slowly lift alternate knees if comfortable, then change hands."]}
};
const allExercises=Object.values(plans).flat().filter((e,i,a)=>a.findIndex(x=>x[0]===e[0])===i);
const $=s=>document.querySelector(s);
const store={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function renderPlan(key){$("#workout-"+key).innerHTML=plans[key].map((e,i)=>'<div class="exercise-row"><span class="num">'+String(i+1).padStart(2,"0")+'</span><div class="ex-info"><button type="button" class="ex-link" data-ex="'+e[0]+'">'+e[0]+'</button><small>'+e[1]+' · Rest '+e[3]+'</small></div></div>').join("");}
renderPlan("a");renderPlan("b");
$("#library-list").innerHTML=allExercises.map(e=>{const g=guides[e[0]];return '<button type="button" class="library-item" data-ex="'+e[0]+'">'+'<img src="img/'+g.photo+'-'+(g.order[1]??0)+'.jpg" alt="" loading="lazy">'+'<span>'+e[0]+'</span></button>';}).join("");
const dialog=$("#ex-dialog");
document.addEventListener("click",e=>{const t=e.target.closest("[data-ex]");if(!t)return;const name=t.dataset.ex,g=guides[name];$("#ex-title").textContent=name;$("#ex-note").textContent=g.note||"";$("#ex-steps").innerHTML=g.steps.map((s,i)=>'<li>'+(i in g.order?'<img src="img/'+g.photo+'-'+g.order[i]+'.jpg" alt="'+name+', step '+(i+1)+'">':'')+'<p><b>Step '+(i+1)+'.</b> '+s+'</p></li>').join("");dialog.showModal();dialog.scrollTop=0;});
// A click whose target is the dialog itself landed on the backdrop.
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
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
