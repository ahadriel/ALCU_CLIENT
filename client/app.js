const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const titles={overview:"Overview",live:"Live Control",mapping:"LED Mapping",scenes:"Scenes",sync:"HyperLED Sync",devices:"Devices"};
function showView(n){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+n));$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===n));$("#page-title").textContent=titles[n]||"Overview";window.scrollTo({top:0,behavior:"smooth"});}
$("#nav").addEventListener("click",e=>{let b=e.target.closest("[data-view]");if(b)showView(b.dataset.view)});
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
const color=$("#color"),hex=$("#hex"),brightness=$("#brightness");
function valid(v){return /^#[0-9a-fA-F]{6}$/.test(v)}
function setColor(v){if(!valid(v))return;v=v.toUpperCase();color.value=v;hex.value=v;$("#ceiling-color").textContent=v;$("#tv-color").textContent=v;document.documentElement.style.setProperty("--cyan",v);$(".orb").style.background="radial-gradient(circle at 30% 28%,#e5ffff,"+v+" 28%,#263b76 78%)";}
color.addEventListener("input",()=>hex.value=color.value.toUpperCase());
hex.addEventListener("change",()=>valid(hex.value)?setColor(hex.value):hex.value=color.value.toUpperCase());
brightness.addEventListener("input",()=>$("#brightness-value").textContent=brightness.value+"%");
$("#apply").addEventListener("click",()=>{setColor(color.value);$(".room").style.opacity=String(.55+Number(brightness.value)/220);$("#apply").textContent="Preview applied ✓";setTimeout(()=>$("#apply").textContent="Apply preview",1100)});
$("#off").addEventListener("click",()=>{setColor("#000000");$("#effect").value="Solid colour";$("#apply").textContent="Preview off ✓";setTimeout(()=>$("#apply").textContent="Apply preview",1100)});
const palettes={"Midnight Drive":["#2767D8","#8B5CF6"],"Aurora":["#20D9B0","#9567FF"],"Cinema":["#FF8A55","#8B5CF6"],"Focus":["#C5D5E4","#A5B4C7"]};
$$("[data-scene]").forEach(b=>b.addEventListener("click",()=>{let p=palettes[b.dataset.scene]||palettes["Midnight Drive"];setColor(p[0]);$("#tv-color").textContent=p[1];$(".tv").style.borderColor=p[1];const msg=$("#scene-message");if(msg)msg.textContent=b.dataset.scene+" preview loaded. Local demo state only.";showView("live")}));
$$("[data-mode]").forEach(b=>b.addEventListener("click",()=>{$$("[data-mode]").forEach(x=>x.classList.toggle("selected",x===b));$("#sync-stat").textContent=b.dataset.mode;}));
$("#new-scene").addEventListener("click",()=>{let n=prompt("Name your demo scene:");if(n&&n.trim())$("#scene-message").textContent="“"+n.trim()+"” is a concept only. Scene saving will be added with the backend."});
