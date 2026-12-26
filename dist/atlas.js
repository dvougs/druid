function mapView(){return '<div id="atlas"><div id="stage"><div id="layers">'+[0,1,2].map(n=>'<img alt="" draggable="false" src="l'+n+'.webp">').join('')+'</div></div><div class="scales">'+['Faerûn','Sword Coast','Neverwinter Wood'].map(t=>'<button>'+t+'</button>').join('')+'</div><div class="control"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Recenter">◎</button></div><aside><select aria-label="Choose place"><option value="">All known places</option>'+atlas.known_places.map(p=>'<option value="'+p.id+'">'+p.name+'</option>').join('')+'</select><div id="caption"></div></aside></div>'+detail('Travel journal',atlas.travel_history.map(p=>link('journal/'+p.chapter+'/'+journal.find(x=>x.title===p.title)?.id,tag(p.date)+p.place,'trip')).join(''))}
function setupMap(id){
let stage=$('#stage'),layers=$('#layers'),imgs=[...layers.querySelectorAll('img')],places=atlas.known_places,sel=$('select'),levels=[0,1.3,2.7],z=2.7,dx=0,dy=0,selected,pts=new Map,limit=(x,m,M)=>Math.min(M,Math.max(m,x))

function draw(){
let w=stage.clientWidth,h=stage.clientHeight,unit=Math.min(w/560,h/490),k=unit*Math.pow(1.63,z-1.4),l=limit((z-.46)/.6,0,1),r=limit((z-1.75)/.6,0,1),cx=w/2+dx,cy=h/2+dy
let sx=k,sy=k*(.7+.3*l+1.15*r),X=x=>cx+(x-396)*sx,Y=y=>cy+(y-232)*sy
let A=[[.12,.11,38,26],[1,1,0,0],[.96,2.30,112,31]]
imgs.forEach((img,i)=>{let [a,b,u,v]=A[i];img.style.transform='translate('+X(-u/a)+'px,'+Y(-v/b)+'px) scale('+sx/a+','+sy/b+')';img.style.opacity=[1-l,l-r,r][i]})
document.querySelectorAll('.scales button').forEach((b,i)=>b.classList.toggle('on',i===(r>.5?2:l>.5?1:0)))
}
function choose(v){sel.value=v||'';selected=places.find(p=>p.id===v);let p=selected;$('#caption').innerHTML=p?tag(p.visited?'Visited':'Known to Aerendil')+p.role+((codex.some(e=>e.id===p.id)||p.id==='timber-camp')?' · '+link('codex/'+p.id,'Codex ↗'):''):'<em>Drag to pan · Pinch or scroll to zoom. Place markers and the route are hidden until their positions can be verified.</em>';draw()}
sel.onchange=()=>choose(sel.value)
function zoom(v){let old=z;z=limit(v,0,4.6);let ratio=Math.pow(1.63,z-old);dx*=ratio;dy*=ratio;draw()}
document.querySelectorAll('.scales button').forEach((b,i)=>b.onclick=()=>{dx=dy=0;zoom(levels[i])})
let [plus,minus,reset]=document.querySelectorAll('.control button');plus.onclick=()=>zoom(z+.5);minus.onclick=()=>zoom(z-.5);reset.onclick=()=>{z=2.7;choose('')}
stage.onwheel=e=>{e.preventDefault();zoom(z-limit(e.deltaY/340,-.35,.35))};let dist=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
stage.onpointerdown=e=>{if(e.target.closest('button'))return;stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)}
stage.onpointermove=e=>{let old=pts.get(e.pointerId);if(!old)return;let d=pts.size===2?dist():0;pts.set(e.pointerId,e);if(d)zoom(z+Math.log(Math.max(.01,dist()/d))*2);else{dx=limit(dx+e.x-old.x,-stage.clientWidth*2,stage.clientWidth*2);dy=limit(dy+e.y-old.y,-stage.clientHeight*2,stage.clientHeight*2);draw()}}
stage.onpointerup=stage.onpointercancel=e=>pts.delete(e.pointerId)
let ro=new ResizeObserver(()=>stage.isConnected?draw():ro.disconnect());ro.observe(stage);choose(id)}
render()
