import {Reflector} from 'three/addons/objects/Reflector.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import '@fontsource/bodoni-moda/latin-400.css'
import '@fontsource/figtree/latin-300.css'
import '@fontsource/figtree/latin-500.css'
import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
const lenis=new Lenis({lerp:still?1:.09,anchors:true})
lenis.on('scroll',ScrollTrigger.update)
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)

// booking (demo: nothing is sent)
const f=document.querySelector('form')
for(let m=660;m<=1290;m+=30){const h=Math.floor(m/60);f.t.add(new Option(`${(h+11)%12+1}:${m%60?'30':'00'} ${h<12?'AM':'PM'}`))}
const now=new Date();f.d.min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10)
f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent=`${f.n.value}, you chose ${f.d.value} at ${f.t.value}. This is a preview, so your booking has not been sent.`}


// collection: name, type, price, body 1-3, sweetness 0-2, food, unusual, note
const W=`Garnet Hour|Red|1299|2|0|grill,veg|0|Soft cherry and plum, easy tannin
Monsoon Shiraz|Red|1599|3|0|grill|0|Black pepper, dark berries, long finish
Old Lantern Cabernet|Red|2899|3|0|grill,cheese|0|Cassis and cedar, firm and structured
Little Fig Pinot|Red|2199|1|0|veg,sea|1|Light, silky, red berries
Quiet Orchard|White|999|1|0|sea,veg|0|Green apple and lime, very crisp
Silk Chenin|White|1199|2|1|veg,sea|0|Ripe pear and honeyed citrus
Sunroom Chardonnay|White|2399|3|0|cheese,veg|0|Creamy, with toast and stone fruit
Spice Route Gewürz|White|1899|2|1|grill,veg|1|Lychee and rose, gently off-dry
First Blush|Rosé|1099|1|0|veg,sea,grill|0|Strawberry and watermelon, dry
Evening Terrace|Rosé|1699|2|0|grill,cheese|1|Deeper pink, pomegranate and spice
Bright Toast Brut|Sparkling|1499|1|0|sea,cheese|0|Fine bubbles, apple and biscuit
Festive Sec|Sparkling|1399|1|1|sweet,veg|0|Lightly sweet and lively
Ruby Bubbles|Sparkling|2499|2|1|grill,sweet|1|A chilled sparkling red
Late Harvest Gold|Dessert|1799|2|2|sweet,cheese|0|Apricot and honey
Velvet Port Style|Dessert|3299|3|2|sweet,cheese|1|Raisin, cocoa, warming`.split('\n').map(l=>{const[n,t,p,b,s,f,u,d]=l.split('|');return{n,t,p:+p,b:+b,s:+s,f:f.split(','),u:+u,d}})
const about={All:'Everything on the shelf.',Red:'Fruit, spice and tannin, from light to bold.',White:'Crisp to creamy, served cool.','Rosé':'Dry, fresh and happy beside most food.',Sparkling:'For arrivals and toasts.',Dessert:'Sweet wines, poured small.'}
const $=s=>document.querySelector(s),rs=n=>'₹'+n.toLocaleString('en-IN')
function bottles(){try{
const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setSize(360,480);r.toneMapping=THREE.ACESFilmicToneMapping
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,.75,.1,50);cam.position.set(0,0,11)
const studio=new THREE.Scene();for(const[x,z,wd,i]of[[-5,3,1,5],[5,2,.5,4],[4,-4,2,2],[0,6,3,.5]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(wd,9),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:2}));m.position.set(x,1,z);m.lookAt(0,0,0);studio.add(m)}
sc.environment=new THREE.PMREMGenerator(r).fromScene(studio,.01).texture
const lathe=(p,m)=>{const x=new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),64),m);sc.add(x);return x}
const body=new THREE.MeshPhysicalMaterial({roughness:.08,clearcoat:1,metalness:.1}),foil=new THREE.MeshStandardMaterial({metalness:.8,roughness:.3})
lathe([[0,-2],[.62,-2],[.68,-1.9],[.68,.35],[.62,.65],[.3,1.05],[.23,1.3],[.22,1.9],[0,1.9]],body)
lathe([[.235,1.35],[.232,1.93],[.25,1.95],[.25,2.05],[0,2.06]],foil)
const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace
const label=new THREE.Mesh(new THREE.CylinderGeometry(.69,.69,1.4,64,1,true,-1.2,2.4),new THREE.MeshStandardMaterial({map:tx,roughness:.8}));label.position.y=-.75;sc.add(label)
const tint={Red:['#12060a','#6d0f26'],White:['#8a7a2c','#c9b46a'],'Rosé':['#b4545c','#d9a0a0'],Sparkling:['#0b1f14','#b89a55'],Dessert:['#5a2a06','#b07a30']}
W.forEach(w=>{const[b,f]=tint[w.t];body.color.set(b);foil.color.set(f);g.fillStyle='#e9e2d6';g.fillRect(0,0,512,512);g.fillStyle='#2a0a10';g.textAlign='center'
g.font='44px serif';g.fillText('VELLINO',256,110);g.fillRect(186,140,140,3);g.font='40px serif';w.n.split(' ').forEach((t,i)=>g.fillText(t,256,230+i*52,300));g.font='30px serif';g.fillText(w.t,256,450)
tx.needsUpdate=true;r.render(sc,cam);w.img=r.domElement.toDataURL('image/webp',.85)})
r.dispose();r.forceContextLoss()}catch(e){console.warn(e)}}
const show=t=>{$('#list').innerHTML=W.filter(w=>t=='All'||w.t==t).map(w=>`<li><img src="${w.img}" alt="Illustration of a ${w.t} bottle, ${w.n}" width="360" height="480"><h3>${w.n}</h3><span>${rs(w.p)}</span><p>${w.t}. ${w.d}. ${['Light','Medium','Full'][w.b-1]} body, ${['dry','off-dry','sweet'][w.s]}.</p></li>`).join('');$('#about').textContent=about[t];[...$('#tabs').children].forEach(x=>x.setAttribute('aria-pressed',x.textContent==t));ScrollTrigger.refresh()}
bottles();Object.keys(about).forEach(t=>{const x=document.createElement('button');x.className='link';x.textContent=t;x.onclick=()=>show(t);$('#tabs').append(x)});show('All')
// layered quiz
const Q=[['What is on the table?',[['Grills and spice','grill'],['Seafood','sea'],['Vegetarian dishes','veg'],['Cheese and snacks','cheese'],['Dessert','sweet']]],
['How many people are drinking?',[['Just two',2],['Three to five',4],['Six to ten',8],['More than ten',14]]],
['Anything to leave out?',['Red','White','Rosé','Sparkling','Dessert'].map(t=>[t,t])],
['Which milk feels right to you?',[['Skim: light and clean',1],['Toned: somewhere between',2],['Full cream: rich and heavy',3],['Not sure',0]]],
['How do you take your coffee?',[['No sugar',0],['A little sugar',1],['Properly sweet',2],['Not sure',-1]]],
['At a new restaurant, you order',[['Something I know',0],['Something new',1]]],
['Budget for one bottle?',[['Up to ₹1,200',1200],['Up to ₹2,000',2000],['Up to ₹3,500',3500]]]]
let A=[]
const layer=(title,html)=>{const s=$('#stack');[...s.children].forEach((c,i,a)=>{c.inert=true;c.style.setProperty('--d',Math.min(a.length-i,3))});const d=document.createElement('div');d.className='layer';d.innerHTML=`<h2>${title}</h2>${html}`;s.append(d);$('#quiz').scrollTop=0;return d}
const btn=(d,t,fn)=>{const x=document.createElement('button');x.type='button';x.className='opt';x.textContent=t;x.onclick=()=>fn(x);d.append(x);return x}
function ask(i){if(i==Q.length)return tried()
const[t,o]=Q[i],d=layer(t,`<p>Question ${i+1} of ${Q.length+1}</p>`),skip=new Set
o.forEach(([l,v])=>btn(d,l,x=>{if(i==2){skip.has(v)?skip.delete(v):skip.add(v);x.setAttribute('aria-pressed',skip.has(v))}else{A[i]=v;ask(i+1)}}))
if(i==2)btn(d,'Continue',()=>{A[2]=[...skip];ask(3)}).className='btn'
if(i)back(d)}
const back=d=>btn(d,'Back',()=>{d.remove();const p=$('#stack').lastChild;p.inert=false;p.style.removeProperty('--d')}).className='link'
function tried(){const d=layer('Have you tried wine before?',`<p>Question ${Q.length+1} of ${Q.length+1}</p>`)
btn(d,'Yes, I have',which);btn(d,'No, this is my first',()=>{A[7]=null;results()});back(d)}
function which(){const d=layer('Which wine did you try?','<label>Type or grape<textarea rows="3" maxlength="200" placeholder="For example: red, Shiraz, sparkling"></textarea></label><p>And how was it?</p>')
for(const[l,v]of[['I liked it',1],['I did not like it',-1]])btn(d,l,()=>{const t=d.querySelector('textarea').value;A[7]={v,m:KEYS.filter(k=>k[0].test(t))};results()});back(d)}
// words people type, and which wines in the collection they point to
const type=t=>w=>w.t==t,name=n=>w=>w.n.includes(n)
const KEYS=[[/\bred\b/i,type('Red'),'red'],[/white/i,type('White'),'white'],[/\bros[eé](?![a-z])/i,type('Rosé'),'rosé'],[/sparkling|champagne|prosecco|bubbl/i,type('Sparkling'),'sparkling'],[/dessert|\bport\b/i,type('Dessert'),'dessert wine'],
[/shiraz|syrah/i,name('Shiraz'),'Shiraz'],[/cabernet(?! franc)/i,name('Cabernet'),'Cabernet'],[/pinot noir/i,name('Pinot'),'Pinot Noir'],[/chardonnay/i,name('Chardonnay'),'Chardonnay'],[/chenin/i,name('Chenin'),'Chenin'],[/gew/i,name('Gew'),'Gewürztraminer'],
[/merlot/i,w=>w.t=='Red'&&w.b==2,'Merlot'],[/sauvignon blanc/i,w=>w.t=='White'&&w.b==1,'Sauvignon Blanc'],[/riesling|moscato/i,w=>w.t=='White'&&w.s==1,'Riesling or Moscato']]
function results(){const past=A[7],near=w=>past?past.m.filter(k=>k[1](w)):[]
const[food,guests,skip,body,sweet,adv,max]=A
const score=w=>(w.f.includes(food)?4:0)-(body?Math.abs(w.b-body):0)-(sweet>=0?Math.abs(w.s-sweet)*1.5:0)+(w.u==adv)+(past&&near(w).length?past.v*3:0)+(past===null?(w.u?-1:0)+(w.b<3&&w.p<2000?1:0):0)
const ok=W.filter(w=>w.p<=max&&!skip.includes(w.t)).sort((a,b)=>score(b)-score(a))
if(ok.length<3){const d=layer('Fewer than three wines fit','<p>Which limit shall we relax?</p>');if(max<3500)btn(d,'Raise my budget',()=>{A[6]=3500;results()});btn(d,'Include every wine type',()=>{A[2]=[];results()});return}
const a=ok.find(w=>!w.u)||ok[0],rest=ok.filter(w=>w!=a),v=[...rest].sort((x,y)=>score(y)-y.p/800-score(x)+x.p/800)[0],r=rest.filter(w=>w!=v),c=r.find(w=>w.u)||r[0]
const why=w=>(w.f.includes(food)?'Suits the food you chose.':`Within your ${rs(max)} budget.`)+(body&&w.b!=body?` ${w.b>body?'Fuller':'Lighter'} than you asked for.`:'')+(sweet>=0&&w.s!=sweet?` ${w.s>sweet?'Sweeter':'Drier'} than you asked for.`:'')+(near(w).length?` ${past.v>0?'Close to':'Note: similar to'} the ${near(w)[0][2]} you ${past.v>0?'liked':'did not like'}.`:'')
const d=layer('Your three wines',(past===null?'<p>Since this is your first wine, we leaned towards easy, approachable bottles.</p>':past.m.length?`<p>We ${past.v>0?'favoured wines like':'moved away from'} ${past.m.map(k=>k[2]).join(', ')}.</p>`:'<p>We did not recognise the wine you typed, so these follow your other answers.</p>')+[['Safe choice',a],['Good value',v],['Conversation starter',c]].map(([k,w])=>`<p><b>${k}</b></p><h3>${w.n}, ${rs(w.p)}</h3><p>${w.d}. ${why(w)}</p>`).join('')+`<p>For ${guests} people at two glasses each, plan on ${Math.ceil(guests*2/5)} bottle(s).</p>`)
btn(d,'Book a visit',()=>{$('#quiz').close();lenis.scrollTo('#book')}).className='btn'
btn(d,'Start again',start).className='link'}
const start=()=>{A=[];$('#stack').innerHTML='';ask(0)}
document.querySelectorAll('.quizbtn').forEach(x=>x.onclick=()=>{start();$('#quiz').showModal();lenis.stop()})
$('#x').onclick=()=>$('#quiz').close();$('#quiz').onclose=()=>lenis.start()

function scene3d(){
const r=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true})
r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.toneMapping=THREE.ACESFilmicToneMapping
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);scene.background=new THREE.Color(0)
const studio=new THREE.Scene();studio.background=new THREE.Color('#050304')
const panel=(c,i,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)}
for(const s of[-1,1]){panel('#fff',6,.5,9,s*5,1,2.5);panel('#ffe9dc',2.5,1.6,7,s*4,1,-4);panel('#fff',1,.15,8,s*1.5,1,6)}
panel('#fff',3,5,3,0,7,0);panel('#8a1030',1.2,8,2,0,-1,-6)
scene.environment=new THREE.PMREMGenerator(r).fromScene(studio,.01).texture
const V=a=>a.map(p=>new THREE.Vector2(...p)),curve=a=>new THREE.SplineCurve(V(a)).getPoints(40)
// one continuous profile: foot, stem, bowl, rolled lip, inner wall
const profile=[...V([[0,-1.7],[.7,-1.73],[.76,-1.715],[.75,-1.69],[.5,-1.66],[.2,-1.62],[.09,-1.54],[.05,-1.35]]),...V([[.042,-.8],[.05,-.2]]),
...curve([[.08,-.04],[.34,.07],[.68,.31],[.9,.66],[.97,1.02],[.92,1.46],[.79,1.95],[.7,2.3]]),...V([[.693,2.318],[.68,2.3]]),
...curve([[.68,2.3],[.77,1.95],[.9,1.46],[.95,1.02],[.88,.67],[.66,.33],[.33,.1],[0,.045]])]
const glass=new THREE.Group();scene.add(glass)
const gm=new THREE.MeshPhysicalMaterial({transmission:1,thickness:.08,ior:1.5,roughness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.6,specularIntensity:1})
glass.add(new THREE.Mesh(new THREE.LatheGeometry(profile,128),gm))
// wine: opaque so it shows through the glass; brighter where the liquid is thin
const slosh={value:0},time={value:0}
const wm=new THREE.MeshPhysicalMaterial({color:'#2a0008',roughness:.06,clearcoat:1,envMapIntensity:.55,side:2})
wm.onBeforeCompile=s=>{s.uniforms.uS=slosh;s.uniforms.uT=time
s.vertexShader='uniform float uS,uT;varying float vY;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;vY=position.y;
transformed.y+=smoothstep(.6,1.05,position.y)*uS*(position.x*.25+sin(position.z*4.+uT*5.)*.04);`)
s.fragmentShader='varying float vY;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`float e=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
totalEmissiveRadiance+=vec3(.22,.0,.018)*e+vec3(.05,.0,.008)*(1.-smoothstep(0.,1.,vY))+vec3(.12,.004,.015)*smoothstep(1.035,1.075,vY);`)}
const side=curve([[0,.055],[.33,.11],[.655,.34],[.872,.67],[.94,1.02]])
glass.add(new THREE.Mesh(new THREE.LatheGeometry([...side,...V([[.944,1.07],[.91,1.048],[.6,1.045],[.3,1.045],[0,1.045]])],128),wm))
// planar reflection on a black polished table
const floor=new Reflector(new THREE.CircleGeometry(9,64),{textureWidth:1024,textureHeight:1024,color:0x999999})
floor.rotation.x=-Math.PI/2;floor.position.y=-1.74;scene.add(floor)
const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d'),gr=g.createRadialGradient(128,128,0,128,128,128)
gr.addColorStop(0,'#00000050');gr.addColorStop(.3,'#000000b0');gr.addColorStop(.6,'#000');g.fillStyle=gr;g.fillRect(0,0,256,256)
const shade=new THREE.Mesh(floor.geometry,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,toneMapped:false}));shade.rotation.x=floor.rotation.x;shade.position.y=-1.735;scene.add(shade)
const N=still?0:90,drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,10),wm.clone(),N);glass.add(drops);drops.frustumCulled=false
const P=Array.from({length:N},()=>({p:new THREE.Vector3(),v:new THREE.Vector3(),life:0,s:0})),o=new THREE.Object3D(),up=new THREE.Vector3(0,1,0),tmp=new THREE.Vector3()
let next=0
const spray=n=>{for(let i=0;i<n;i++){const d=P[next++%N],a=Math.random()*1.6-.8,q=Math.random()
d.p.set(Math.cos(a)*.5,1.1,Math.sin(a)*.5);d.v.set(Math.cos(a)*(.2+q),2.6+Math.random()*2,Math.sin(a)*(.2+q));d.life=1;d.s=.008+Math.random()**3*.045}}
// motion blur along the camera's movement
const comp=new EffectComposer(r,new THREE.WebGLRenderTarget(1,1,{samples:4,type:THREE.HalfFloatType}))
comp.addPass(new RenderPass(scene,cam))
const blur=new ShaderPass({uniforms:{tDiffuse:{value:null},v:{value:new THREE.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0,1);}',
fragmentShader:'uniform sampler2D tDiffuse;uniform vec2 v;varying vec2 u;void main(){vec4 c=vec4(0);for(int i=0;i<16;i++)c+=texture2D(tDiffuse,u+v*(float(i)/15.-.5));gl_FragColor=c/16.;}'})
comp.addPass(blur);comp.addPass(new OutputPass())
const st={a:0,h:.9,d:11.5,side:0,y:0}
const tl=gsap.timeline({scrollTrigger:{trigger:'#story',start:'top top',end:'bottom bottom',scrub:still?true:2.5}})
;[{a:.55,h:1.7,d:10.5,side:-1,y:.15},{a:1.1,h:.7,d:10.5,side:1,y:.1},{a:1.65,h:2.1,d:10.5,side:-1,y:.15},{a:2.2,h:1.1,d:10.8,side:1,y:0}].forEach(s=>tl.to(st,{...s,ease:'sine.inOut',duration:1}))
let w,h,vel=0,last=0,pa=0,ph=0
const size=()=>{w=r.domElement.clientWidth;h=r.domElement.clientHeight;r.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h};addEventListener('resize',size);size()
gsap.ticker.add((t,dt)=>{const bottom=$('#story').getBoundingClientRect().bottom;$('header').classList.toggle('solid',bottom<80);if(bottom<0||$('#quiz').open)return
const s=Math.min(dt/1000,.05);time.value=t
vel+=(Math.min(Math.abs(scrollY-last)/40,1.5)-vel)*.1;last=scrollY;slosh.value=still?0:vel*Math.sin(t*4)
if(N&&vel>.3)spray(Math.ceil(vel*2))
P.forEach((d,i)=>{if(d.life>0){d.life-=s;d.v.y-=6*s;d.p.addScaledVector(d.v,s)}o.position.copy(d.p);o.quaternion.setFromUnitVectors(up,tmp.copy(d.v).normalize());o.scale.setScalar(d.life>0?d.s*Math.min(1,d.life*2):0);o.scale.y*=1+d.v.length()*.4;o.updateMatrix();drops.setMatrixAt(i,o.matrix)});drops.instanceMatrix.needsUpdate=true
const m=w<=760,dist=st.d*(m?1.8:1),hero=Math.max(0,1-scrollY/h)
cam.position.set(Math.sin(st.a)*dist,st.h,Math.cos(st.a)*dist);cam.lookAt(0,.25+st.y,0)
cam.setViewOffset(w,h,m?0:st.side*w*.22,m?h*(.17-.03*hero):h*.11*hero,w,h);cam.updateProjectionMatrix()
const clamp=x=>THREE.MathUtils.clamp(x,-.035,.035)
blur.uniforms.v.value.set(still?0:clamp((st.a-pa)*.9),still?0:clamp((st.h-ph)*.6));pa=st.a;ph=st.h
comp.render()})
}
try{scene3d()}catch(e){console.warn(e)}
