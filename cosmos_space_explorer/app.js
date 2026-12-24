const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const NASA_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic/";
const LAUNCH_URL = "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=12&mode=detailed";
const planetNames = ["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"];
const fallbackPlanets = [
 {id:"mercury",name:"Mercury",semimajorAxis:0.39,meanRadius:2439.7,massValue:.0553,massExponent:24,perihelion:46.0,aphelion:69.8,eccentricity:.2056, siderealOrbit:87.97,moons:0,gravity:3.7,avgTemp:167,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:0.034,escape:4.25,bodyType:"Terrestrial",description:"Mercury is the smallest planet in our solar system and the closest to the Sun."},
 {id:"venus",name:"Venus",semimajorAxis:.72,meanRadius:6051.8,massValue:.815,massExponent:24,perihelion:107.5,aphelion:108.9,eccentricity:.0068,siderealOrbit:224.7,moons:0,gravity:8.87,avgTemp:464,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:177.4,escape:10.36,bodyType:"Terrestrial",description:"Venus is a rocky planet with a thick atmosphere and extremely hot surface."},
 {id:"earth",name:"Earth",semimajorAxis:1,meanRadius:6371,massValue:5.97237,massExponent:24,perihelion:147.1,aphelion:152.1,eccentricity:.0167,siderealOrbit:365.256,moons:1,gravity:9.81,avgTemp:15,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:23.44,escape:11.19,bodyType:"Terrestrial",description:"Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water."},
 {id:"mars",name:"Mars",semimajorAxis:1.52,meanRadius:3389.5,massValue:.107,massExponent:24,perihelion:206.7,aphelion:249.3,eccentricity:.0934,siderealOrbit:687,moons:2,gravity:3.71,avgTemp:-65,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:25.19,escape:5.03,bodyType:"Terrestrial",description:"Mars is a cold desert world with a thin atmosphere and two small moons."},
 {id:"jupiter",name:"Jupiter",semimajorAxis:5.2,meanRadius:69911,massValue:317.8,massExponent:24,perihelion:740.6,aphelion:816.4,eccentricity:.0489,siderealOrbit:4332.6,moons:95,gravity:24.79,avgTemp:-110,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:3.13,escape:59.5,bodyType:"Gas giant",description:"Jupiter is the largest planet in the solar system, known for its Great Red Spot and many moons."},
 {id:"saturn",name:"Saturn",semimajorAxis:9.54,meanRadius:58232,massValue:95.16,massExponent:24,perihelion:1352.6,aphelion:1514.5,eccentricity:.0565,siderealOrbit:10759,moons:146,gravity:10.44,avgTemp:-140,discoveredBy:"Known since antiquity",discoveryDate:"Ancient times",axialTilt:26.73,escape:35.5,bodyType:"Gas giant",description:"Saturn is a gas giant best known for its spectacular system of icy rings."},
 {id:"uranus",name:"Uranus",semimajorAxis:19.19,meanRadius:25362,massValue:14.54,massExponent:24,perihelion:2741.3,aphelion:3003.6,eccentricity:.046,siderealOrbit:30687,satellites:27,moons:27,gravity:8.69,avgTemp:-195,discoveredBy:"William Herschel",discoveryDate:"1781",axialTilt:97.77,escape:21.3,bodyType:"Ice giant",description:"Uranus is an ice giant that rotates on its side and has a pale blue atmosphere."},
 {id:"neptune",name:"Neptune",semimajorAxis:30.07,meanRadius:24622,massValue:17.15,massExponent:24,perihelion:4444.5,aphelion:4545.7,eccentricity:.009,siderealOrbit:60190,moons:14,gravity:11.15,avgTemp:-200,discoveredBy:"Johann Galle",discoveryDate:"1846",axialTilt:28.32,escape:23.5,bodyType:"Ice giant",description:"Neptune is a distant, dark, cold world with powerful winds and a deep blue appearance."}
];
const colors={Mercury:"#9aa3ad",Venus:"#f6a23a",Earth:"#25b6d2",Mars:"#ed4b4b",Jupiter:"#e9ad65",Saturn:"#f4d34f",Uranus:"#20c9db",Neptune:"#2868e8"};
const orbs={Mercury:"radial-gradient(circle at 30% 28%,#c4c8ce,#777e89 55%,#394353)",Venus:"radial-gradient(circle at 30% 25%,#ffe0a1,#d58c42 58%,#75472d)",Earth:"radial-gradient(circle at 30% 25%,#a2f4ff,#24a8b7 45%,#15508c)",Mars:"radial-gradient(circle at 30% 25%,#ffb078,#d94b2e 55%,#762b28)",Jupiter:"repeating-linear-gradient(170deg,#d7a66a 0 8px,#a9683e 9px 15px,#efd19a 16px 24px)",Saturn:"radial-gradient(circle at 30% 25%,#fff0a0,#d4ad4c 60%,#8a692a)",Uranus:"radial-gradient(circle at 30% 25%,#a2ffff,#32c9d3 60%,#167c9e)",Neptune:"radial-gradient(circle at 30% 25%,#82b7ff,#2857d4 60%,#142c83)"};
let planets=[...fallbackPlanets], selectedPlanet="Earth", launches=[];

function switchSection(id){$$(".section").forEach(s=>s.classList.toggle("active-section",s.id===id));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.section===id));window.scrollTo({top:0,behavior:"smooth"});}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>switchSection(b.dataset.section)));

function setApodLoading(){ $("#apod-media").innerHTML='<div class="loader"></div><span>Loading astronomy picture...</span>'; }
async function loadApod(date=""){
 setApodLoading(); $("#apod-status").textContent="Connecting to NASA APOD…";
 try{
  const url=new URL(NASA_URL);url.searchParams.set("api_key","DEMO_KEY");if(date)url.searchParams.set("date",date);
  const res=await fetch(url);if(!res.ok)throw new Error(`NASA API returned ${res.status}`);
  const d=await res.json();
  $("#apod-title").textContent=d.title||"Astronomy Picture of the Day";
  $("#apod-explanation").textContent=d.explanation||"No explanation was provided.";
  $("#apod-detail-date").textContent=d.date||date||"Today";$("#apod-type").textContent=d.media_type||"Image";$("#apod-credit").textContent=d.credit||d.copyright||"NASA";
  const media=$("#apod-media");
  if(d.media_type==="video"){media.innerHTML=`<iframe src="${d.url}" title="NASA APOD video" allowfullscreen></iframe>`;}
  else{media.innerHTML=`<img src="${d.hdurl||d.url}" alt="${(d.alt||d.title||"Astronomy picture").replaceAll('"',"")}">`;}
  $("#apod-full").href=d.hdurl||d.url||d.permalink||"#";$("#apod-status").textContent="Live data from NASA Astronomy Picture of the Day.";
 }catch(e){$("#apod-media").innerHTML='<div class="empty">NASA image could not be loaded. Check your connection or try another date.</div>';$("#apod-status").textContent=e.message;}
}
$("#load-apod").addEventListener("click",()=>loadApod($("#apod-date").value));$("#today-btn").addEventListener("click",()=>{ $("#apod-date").value="";loadApod();});
$("#apod-date").max=new Date().toISOString().slice(0,10);

function clean(v,unit=""){return v===undefined||v===null||v===""?"—":`${Number.isFinite(Number(v))?Number(v).toLocaleString(undefined,{maximumFractionDigits:3}):v}${unit}`;}
function fact(label,value){return `<div class="fact"><span>${label}</span><b>${value??"—"}</b></div>`;}
function getPlanet(name){return planets.find(p=>p.name.toLowerCase()===name.toLowerCase())||fallbackPlanets.find(p=>p.name===name);}
function renderPlanets(){
 $("#planet-strip").innerHTML=planetNames.map(n=>{let p=getPlanet(n);return `<button class="planet-chip ${selectedPlanet===n?"selected":""}" data-planet="${n}"><div class="planet-orb" style="background:${orbs[n]}"></div><b>${n}</b><small>${clean(p.semimajorAxis," AU")}</small></button>`}).join("");
 $$(".planet-chip").forEach(b=>b.addEventListener("click",()=>{selectedPlanet=b.dataset.planet;renderPlanets();}));
 const p=getPlanet(selectedPlanet),name=p.name,diam=(p.meanRadius||0)*2,period=p.sideralOrbit||p.siderealOrbit;
 $("#planet-feature").innerHTML=`<div class="planet-big-orb" style="background:${orbs[name]}"></div><div><h2>${name}</h2><p>${p.description||`${name} is one of the eight planets in our solar system.`}</p></div>`;
 $("#planet-stats").innerHTML=[
  ["Semimajor Axis",clean(p.semimajorAxis," AU")],["Mean Radius",clean(p.meanRadius," km")],
  ["Mass",p.massValue?`${p.massValue} × 10^${p.massExponent||24} kg`:"—"],["Density",p.density?clean(p.density," g/cm³"):"—"],
  ["Orbital Period",period?clean(period," days"):"—"],["Rotation Period",p.sideralRotation?clean(p.sideralRotation," hours"):"—"],
  ["Moons",clean(p.moons??p.satellites??0)],["Gravity",clean(p.gravity," m/s²")]
 ].map(([a,b])=>`<div class="stat-card"><small>${a}</small><b>${b}</b></div>`).join("");
 $("#discovery-info").innerHTML=fact("Discovered By",p.discoveredBy||"Known since antiquity")+fact("Discovery Date",p.discoveryDate||"Ancient times")+fact("Body Type",p.bodyType||"Planet")+fact("Volume",p.vol?`${p.vol.volValue} × 10^${p.vol.volExponent} km³`:"—");
 $("#quick-facts").innerHTML=fact("Mass",p.massValue?`${p.massValue} × 10^${p.massExponent||24} kg`:"—")+fact("Surface gravity",clean(p.gravity," m/s²"))+fact("Density",clean(p.density," g/cm³"))+fact("Axial tilt",clean(p.axialTilt??p.axialTilt,"°"));
 $("#orbital-facts").innerHTML=fact("Perihelion",clean(p.perihelion," million km"))+fact("Aphelion",clean(p.aphelion," million km"))+fact("Eccentricity",clean(p.eccentricity))+fact("Inclination",clean(p.inclination,"°"))+fact("Axial Tilt",clean(p.axialTilt,"°"))+fact("Avg Temperature",clean(p.avgTemp??p.avgTemp,"°C"))+fact("Escape Velocity",clean(p.escape," km/s"));
 $("#planet-table").innerHTML=planetNames.map(n=>{let q=getPlanet(n);let mass=q.massValue?Number(q.massValue).toFixed(3):"—";let orbit=q.sideralOrbit||q.siderealOrbit;let type=(q.bodyType||"Terrestrial").toLowerCase().includes("giant")?(String(q.bodyType).toLowerCase().includes("ice")?"Ice Giant":"Gas Giant"):"Terrestrial";return `<tr><td><span class="planet-name"><i class="mini-dot" style="background:${colors[n]}"></i>${n}</span></td><td>${clean(q.semimajorAxis)}</td><td>${clean((q.meanRadius||0)*2)}</td><td>${mass}</td><td>${orbit?`${clean(orbit)} days`:"—"}</td><td>${clean(q.moons??q.satellites??0)}</td><td><span class="type-tag">${type}</span></td></tr>`}).join("");
 $("#planet-learn").onclick=()=>openModal(`<h2>${name}</h2><p>${p.description||""}</p><p>${fact("Mean radius",clean(p.meanRadius," km"))}${fact("Orbital period",clean(period," days"))}${fact("Gravity",clean(p.gravity," m/s²"))}</p>`);
}
async function loadPlanetApi(){
 const token=localStorage.getItem("cosmos_solar_token");
 if(!token){$("#planet-status").innerHTML='Showing reference values. To load the full live Solar System OpenData dataset, add your free API token in settings below.';return;}
 try{
  const res=await fetch("https://api.le-systeme-solaire.net/rest/bodies/?filter[]=isPlanet,eq,true",{headers:{Authorization:`Bearer ${token}`}});
  if(!res.ok)throw new Error(`Solar System API returned ${res.status}`);
  const data=await res.json();const rows=data.bodies||data;
  const byName=new Map(rows.map(x=>[String(x.englishName||x.name||"").toLowerCase(),x]));
  planets=fallbackPlanets.map(base=>{const x=byName.get(base.name.toLowerCase());if(!x)return base;return {...base,...x,name:base.name,moons:x.moons?.length??base.moons,meanRadius:x.meanRadius??base.meanRadius,semimajorAxis:x.semimajorAxis?x.semimajorAxis/149597870.7:base.semimajorAxis,perihelion:x.perihelion?x.perihelion/1e6:base.perihelion,aphelion:x.aphelion?x.aphelion/1e6:base.aphelion,gravity:x.gravity??base.gravity,description:base.description,bodyType:x.bodyType||base.bodyType,discoveredBy:x.discoveredBy||base.discoveredBy,discoveryDate:x.discoveryDate||base.discoveryDate};});
  $("#planet-status").textContent="Live planetary data loaded from Solar System OpenData.";
 }catch(e){$("#planet-status").textContent=`Could not load live planet data: ${e.message}. Showing reference values.`;}
 renderPlanets();
}
$("#planet-refresh").addEventListener("click",loadPlanetApi);

function launchDate(l){const d=l.net||l.window_start||l.net_precision?.name||"Date TBD";try{return new Date(d).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short",timeZone:"UTC"})+" UTC"}catch{return d;}}
function launchLocation(l){return l.pad?.location?.name||l.pad?.name||"Location TBD";}
function launchImage(l){return l.image?.image_url||l.image||"";}
function launchDescription(l){return l.mission?.description||l.mission?.name||"Mission information will be updated by the launch provider.";}
function renderLaunches(){
 $("#launch-count").textContent=launches.length||"—";
 if(!launches.length){$("#featured-launch").innerHTML='<div class="empty">No upcoming launches returned right now.</div>';$("#launch-grid").innerHTML="";return;}
 const l=launches[0],img=launchImage(l);
 $("#featured-launch").innerHTML=`<div><span class="badge">★ Featured Launch</span> <span class="badge">${l.status?.name||"Upcoming"}</span><h2>${l.name||"Upcoming mission"}</h2><p class="muted">${l.launch_service_provider?.name||"Launch provider"} · ${l.rocket?.configuration?.name||"Rocket details pending"}</p><div class="feature-meta"><div class="meta-box"><small>▣ Launch Date</small><b>${launchDate(l)}</b></div><div class="meta-box"><small>◷ Launch Time</small><b>${l.net?new Date(l.net).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit",timeZone:"UTC"})+" UTC":"TBD"}</b></div><div class="meta-box"><small>⌖ Location</small><b>${launchLocation(l)}</b></div><div class="meta-box"><small>◉ Country</small><b>${l.pad?.location?.country?.name||"—"}</b></div></div><p class="feature-desc">${launchDescription(l)}</p><button class="primary" id="featured-details">◉ View Full Details</button></div><img class="hero-image" src="${img}" alt="${l.name||"Launch vehicle"}" onerror="this.style.visibility='hidden'">`;
 $("#featured-details").onclick=()=>showLaunch(l);
 $("#launch-grid").innerHTML=launches.slice(1).map((x,i)=>`<article class="launch-card panel"><img src="${launchImage(x)}" alt="" onerror="this.style.display='none'"><div class="launch-body"><h3>${x.name||"Upcoming launch"}</h3><p>▣ ${x.launch_service_provider?.name||"Provider TBD"}</p><p>◷ ${launchDate(x)}</p><p>🚀 ${x.rocket?.configuration?.name||"Rocket TBD"}</p><p>⌖ ${launchLocation(x)}</p><div class="launch-actions"><button class="secondary small" data-launch="${i+1}">Details</button><button class="secondary small" aria-label="Save launch">♡</button></div></div></article>`).join("");
 $$("[data-launch]").forEach(b=>b.addEventListener("click",()=>showLaunch(launches[Number(b.dataset.launch)])));
 $("#launch-status").textContent=`Showing ${launches.length} upcoming missions from Launch Library 2`;
}
function showLaunch(l){openModal(`<h2>${l.name||"Launch details"}</h2>${launchImage(l)?`<img src="${launchImage(l)}" alt="">`:""}<p>${launchDescription(l)}</p>${fact("Launch date",launchDate(l))}${fact("Provider",l.launch_service_provider?.name||"—")}${fact("Rocket",l.rocket?.configuration?.name||"—")}${fact("Location",launchLocation(l))}${fact("Status",l.status?.name||"—")}`);}
async function loadLaunches(){
 $("#launch-status").textContent="Loading launch schedule…";$("#launch-grid").innerHTML='<div class="empty"><span class="loader"></span><p>Fetching upcoming launches…</p></div>';
 try{const r=await fetch(LAUNCH_URL);if(!r.ok)throw new Error(`Launch API returned ${r.status}`);const d=await r.json();launches=d.results||[];renderLaunches();}
 catch(e){launches=[];$("#featured-launch").innerHTML=`<div class="empty">Could not load launch data: ${e.message}. The API may be rate-limited; try again later.</div>`;$("#launch-grid").innerHTML="";$("#launch-status").textContent="Launch data unavailable";}
}
$("#refresh-launches").addEventListener("click",loadLaunches);
function openModal(html){$("#modal-content").innerHTML=html;$("#modal").classList.add("show");}
$("#modal-close").onclick=()=>$("#modal").classList.remove("show");$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")});
function addTokenSettings(){
 const box=document.createElement("article");box.className="panel info-panel";box.innerHTML='<h3>⚙ API Settings</h3><p class="muted">Solar System OpenData requires a free bearer token. Paste it here to load live planet facts. The token stays in this browser only.</p><input id="solar-token" type="password" placeholder="Paste Solar System API token" style="width:100%;padding:10px;background:#0c1a30;color:white;border:1px solid #304767;border-radius:7px"><div style="display:flex;gap:8px;margin-top:9px"><button class="primary small" id="save-token">Save token</button><button class="secondary small" id="clear-token">Clear</button></div><p class="api-note">Get a free key from the Solar System OpenData website.</p>';
 $("#planets .planet-layout .right-stack").append(box);
 $("#solar-token").value=localStorage.getItem("cosmos_solar_token")||"";
 $("#save-token").onclick=()=>{localStorage.setItem("cosmos_solar_token",$("#solar-token").value.trim());loadPlanetApi();};
 $("#clear-token").onclick=()=>{localStorage.removeItem("cosmos_solar_token");$("#solar-token").value="";planets=[...fallbackPlanets];renderPlanets();loadPlanetApi();};
}
addTokenSettings();renderPlanets();loadApod();loadLaunches();loadPlanetApi();
