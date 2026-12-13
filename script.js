// ["m", السؤال, الصحيحة, خطأ1, خطأ2, خطأ3, شرح]  |  ["t", العبارة, true/false, شرح]  |  ["e", السؤال, [[عنوان الحقل, الجواب, السماح, الوحدة]], خطوات الحل]
const Q=[
["m","تعتمد الحسابات الكيميائية على ......","قانون حفظ الكتلة","قانون حفظ الحرارة","ثابت أفوجادرو","النسبة المولية الثابتة","قانون حفظ الكتلة: كتلة المتفاعلات = كتلة النواتج"],
["m","كم نسبة المردود المئوي لتفاعل كيميائي إذا كان المردود النظري 10 g والمردود الفعلي 5 g:","50%","15%","25%","5%","(5 ÷ 10) × 100 = 50%"],
["m","العلاقة الصحيحة التي تحسب نسبة المردود المئوية هي:","المردود الفعلي ÷ المردود النظري × 100","المردود النظري ÷ المردود الفعلي × 100","المردود الفعلي ÷ المردود النظري × 10","المردود النظري ÷ المردود الفعلي × 10","المردود المئوي = (الفعلي ÷ النظري) × 100"],
["m","يعرف المردود الفعلي بأنه يمكن حسابه .....","من خلال التجربة العملية","من المادة متفاعلة معطاة في التفاعل","من خلال المحاكاة التجريبية","المادة المحددة للتفاعل","المردود الفعلي يُقاس عملياً في المختبر، أما النظري فيُحسب من المعادلة"],
["m","كم نسبة المردود المئوي لتفاعل كيميائي إذا كان المردود النظري 10 g والمردود الفعلي 7.5 g:","75%","17%","57%","7%","(7.5 ÷ 10) × 100 = 75%"],
["m","الصيغة التي تبين أصغر نسبة عددية صحيحة لمولات العناصر في المركب تسمى:","الصيغة الأولية","الصيغة الجزيئية","الصيغة البنائية","الصيغة الذرية"],
["m","الصيغة الأولية لمركب فوق أكسيد الهيدروجين H₂O₂ هي:","HO","H₂O₂","H₂O","H½O½","نقسم الرمزين على 2 فتصير HO"],
["m","الصيغة الأولية لمركب يتكون من 59.95% أكسجين و 40.05% كبريت هي (S = 32 g/mol ، O = 16 g/mol):","SO₃","SO","S₃O","SO₂","S: 40.05 ÷ 32 ≈ 1.25 ، O: 59.95 ÷ 16 ≈ 3.75 ← النسبة 1 : 3"],
["m","الصيغة التي تعطي العدد الفعلي للذرات من كل عنصر في جزيء واحد من المادة تسمى:","الصيغة الجزيئية","الصيغة الأولية","الصيغة التجريبية","الصيغة البنائية"],
["m","الصيغة الجزيئية للبنزين إذا علمت أن الصيغة الأولية هي CH والكتلة المولية له تساوي 78.12 g/mol (C = 12 ، H = 1):","C₆H₆","CH","C₂H₂","C₃H₆","كتلة CH = 13 ← 78.12 ÷ 13 ≈ 6 ← C₆H₆"],
["m","مركب يحتوي على عدد معين من جزيئات الماء المرتبطة بذراته يسمى:","ملح مائي","مركب عضوي","مركب غير عضوي","ملح لا مائي"],
["m","أي الصيغ التالية تمثل كلوريد الكوبلت II سداسي الماء:","CoCl₂·6H₂O","KCl₂·6H₂O","CaCl₂·6H₂O","CCl₂·6H₂O","Co = كوبلت ، وسداسي = 6 جزيئات ماء"],
["m","الصيغة الأولية لمركب البروبان C₃H₈ هي:","C₃H₈","CH","CH₄","C₂H₄","النسبة 3 : 8 هي أصغر نسبة صحيحة فلا تُختصر"],
["m","تعتمد كمية المواد الناتجة على كمية:","المادة المحددة للتفاعل","المادة الفائضة من التفاعل","المادة الناتجة من التفاعل","إحدى المواد المتفاعلة","المادة المحددة تنتهي أولاً فتحدد كمية الناتج"],
["m","في التفاعل 4Fe + 3O₂ → 2Fe₂O₃ إذا كانت كتلة المواد المتفاعلة تساوي 319.4 g فإن كتلة المواد الناتجة تساوي:","319.4 g","119.4 g","219.4 g","419.4 g","قانون حفظ الكتلة: كتلة النواتج = كتلة المتفاعلات"],
["t","عند تسخين ملح مائي، تُطرد جزيئات الماء تاركة وراءها الملح اللامائي.",true],
["t","يطبق قانون حفظ الكتلة على المواد المتفاعلة فقط.",false,"يطبق على المتفاعلات والنواتج معاً"],
["t","الصيغة الجزيئية هي التي تبين أصغر نسبة عددية صحيحة لمولات العناصر في المركب.",false,"هذا تعريف الصيغة الأولية"],
["t","النسبة المولية هي نسبة بين أعداد المولات لأي مادتين في المعادلة الكيميائية الموزونة.",true],
["t","تسمى النسب المئوية بالكتلة لكل العناصر في المركب التركيب النسبي المئوي للمركب.",true],
["t","المادة المحددة للتفاعل هي التي تحدد سير التفاعل وكمية المادة الناتجة.",true],
["t","لا يتطلب لحل مسألة بالحسابات الكيميائية كتابة معادلة كيميائية موزونة.",false,"لازم معادلة موزونة لأن النسب المولية تؤخذ منها"],
["t","الأملاح المائية هي مركبات أيونية صلبة فيها جزيئات ماء محتجزة.",true],
["t","يتوقف التفاعل الكيميائي عندما تُستنفذ أي من المواد المتفاعلة تماماً.",true,"يتوقف عند نفاد أول مادة متفاعلة (المادة المحددة)"],
["t","ينتج دائماً التفاعل الكيميائي مردود فعلي مطابق للمردود النظري المتوقع.",false,"المردود الفعلي غالباً أقل من النظري"],
["e","ما التركيب النسبي المئوي لثاني أكسيد الكربون CO₂ ؟\n(C = 12 ، O = 16)",[["النسبة المئوية للكربون C (%)",27.27,0.2],["النسبة المئوية للأكسجين O (%)",72.73,0.2]],"1) الكتلة المولية لـ CO₂ = 12 + (2 × 16) = 44 g/mol\n2) %C = (12 ÷ 44) × 100 ≈ 27.27%\n3) %O = (32 ÷ 44) × 100 ≈ 72.73%\n✓ المجموع = 100%"],
["e","من سلبيات احتراق غاز البروبان C₃H₈ إنتاج غاز ثاني أكسيد الكربون CO₂ ، مما يزيد من تركيزه في الغلاف الجوي.\nما عدد مولات CO₂ التي تنتج عن احتراق 10 mol من C₃H₈ في كمية وافرة من الأكسجين؟\n\nC₃H₈ + 5O₂ → 3CO₂ + 4H₂O",[["عدد مولات CO₂ (mol)",30,0.01]],"1) المعادلة موزونة، والنسبة المولية C₃H₈ : CO₂ = 1 : 3\n2) mol CO₂ = 10 × (3 ÷ 1) = 30 mol\n3) الأكسجين وافر، فالبروبان هو المادة المحددة وهو اللي يحدد الناتج"]
];
const G=[
{id:"f",ic:"🧬",t:"الصيغ الكيميائية: أولية، جزيئية، بنائية",sub:"اختيار من متعدد",idx:[5,6,7,8,9,12],tips:[
["الأولية ≠ الجزيئية","الصيغة الأولية (التجريبية) = أصغر نسبة عددية صحيحة للمولات. الصيغة الجزيئية = العدد الفعلي للذرات في جزيء واحد."],
["كيف أحول من أولية لجزيئية؟","n = الكتلة المولية ÷ كتلة الصيغة الأولية، ثم نضرب الصيغة الأولية في n."],
["الصيغة البنائية","تبين ترتيب الذرات وكيف ترتبط ببعض، وليست هي الأولية ولا الجزيئية."],
["انتبه","إذا كانت النسبة (مثل 3 : 8) أصغر نسبة صحيحة فالصيغة الأولية هي نفسها ولا تُختصر."]]},
{id:"y",ic:"📊",t:"المردود: النظري والفعلي والمئوي",sub:"اختيار من متعدد",idx:[1,2,3,4],tips:[
["النظري ≠ الفعلي","المردود النظري يُحسب من المعادلة الموزونة (أقصى كمية ممكنة). المردود الفعلي يُقاس عملياً في المختبر."],
["القانون","المردود المئوي = (المردود الفعلي ÷ المردود النظري) × 100 ، والفعلي دائماً في البسط."],
["انتبه للضرب","الضرب في 100 وليس 10، والفعلي فوق النظري وليس العكس."]]},
{id:"m",ic:"⚖️",t:"قانون حفظ الكتلة والمادة المحددة",sub:"اختيار من متعدد",idx:[0,13,14],tips:[
["قانون حفظ الكتلة","كتلة المتفاعلات = كتلة النواتج، فهو يطبق على الطرفين."],
["المحددة ≠ الفائضة","المادة المحددة تنتهي أولاً وتحدد كمية الناتج، والفائضة يبقى منها جزء بعد التفاعل."]]},
{id:"h",ic:"💧",t:"الأملاح المائية",sub:"اختيار من متعدد",idx:[10,11],tips:[
["مائي ≠ لا مائي","الملح المائي فيه جزيئات ماء مرتبطة، والملح اللامائي هو الباقي بعد تسخينه وطرد الماء."],
["تسمية الصيغة","سداسي = 6 ، خماسي = 5 ، وعدد جزيئات الماء يُكتب بعد النقطة مثل ·6H₂O"]]},
{id:"tf",ic:"✅",t:"صح وخطأ",sub:"10 عبارات",idx:[15,16,17,18,19,20,21,22,23,24],tips:[
["انتبه للكلمة الحساسة","أغلب العبارات الخاطئة تغيّر كلمة وحدة: (الجزيئية) بدل (الأولية)، (فقط) بدل (المتفاعلات والنواتج)، (دائماً) بدل (غالباً)."],
["كلمات التعميم","كلمات مثل (دائماً) و(فقط) و(لا يتطلب) تخلي العبارة مشبوهة، فركز عليها."]]},
{id:"es",ic:"🧪",t:"المقالي: حل خطوة بخطوة",sub:"سؤالين، اكتب جوابك الرقمي ويطلع لك الحل",idx:[25,26],tips:[
["التركيب النسبي المئوي","نسبة العنصر % = (كتلته في 1 مول من المركب ÷ الكتلة المولية للمركب) × 100"],
["النسبة المولية","خذ النسبة من المعادلة الموزونة (المعاملات)، ثم اضرب عدد المولات المعطى فيها."],
["كيف تجاوب","اكتب الرقم فقط في الخانة، ثم اضغط تحقق. وإذا ما عرفت اضغط (ما أعرف) ويطلع لك الحل."]]}
];
const ALL={id:"all",t:"كل الأسئلة",idx:Q.map((_,k)=>k)};
const $=id=>document.getElementById(id);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const scr=n=>{["home","brief","quiz","end"].forEach(x=>$(x).classList.toggle("hide",x!=n));window.scrollTo(0,0)};
const ld=k=>{try{return localStorage.getItem("cq_"+k)}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem("cq_"+k,v)}catch(e){}};
const num=s=>parseFloat(String(s).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[٫,،]/g,".").replace(/[^\d.\-]/g,""));
let cur,list,i,score,wrong;

function home(){
  $("allc").textContent=Q.length+" سؤال";
  const g=$("grid");g.innerHTML="";
  G.forEach(x=>{
    const b=document.createElement("button");b.className="glass lc";
    const best=ld(x.id);
    b.innerHTML='<span class="ic"></span><span><b></b><small></small><em></em></span>';
    b.children[0].textContent=x.ic;
    const s=b.children[1];s.children[0].textContent=x.t;
    s.children[1].textContent=x.sub+" • "+x.idx.length+" سؤال";
    if(best)s.children[2].textContent="أفضل نتيجة: "+best+" / "+x.idx.length;
    b.onclick=()=>openList(x);g.appendChild(b)});
  scr("home");
}
function openList(g){
  cur=g;$("bt").textContent=g.ic+" "+g.t;$("bs").textContent=g.sub+" • "+g.idx.length+" سؤال";
  const b=$("tips");b.innerHTML="";
  g.tips.forEach(([h,p])=>{const d=document.createElement("div");d.className="glass tip";const e=document.createElement("b");e.textContent=h;const f=document.createElement("span");f.textContent=p;f.dir="auto";d.append(e,f);b.appendChild(d)});
  $("go").textContent="ابدأ ("+g.idx.length+" سؤال) ←";scr("brief");
}
function begin(g){cur=g;list=shuf(g.idx.map(k=>Q[k]));i=0;score=0;wrong=[];scr("quiz");show()}
function show(){
  const q=list[i];
  $("cnt").textContent="سؤال "+(i+1)+" من "+list.length;
  $("sc").textContent="الصحيح: "+score;
  $("pb").style.width=(i/list.length*100)+"%";
  $("qt").textContent=q[1];
  $("note").classList.add("hide");$("nx").classList.add("hide");
  const o=$("ops");o.innerHTML="";
  if(q[0]=="e"){
    o.className="";
    q[2].forEach(([l],k)=>{const w=document.createElement("label");w.className="fld";const s=document.createElement("span");s.textContent=l;const n=document.createElement("input");n.type="text";n.inputMode="decimal";n.dir="ltr";n.id="f"+k;n.placeholder="اكتب الرقم";n.onkeydown=e=>{if(e.key=="Enter")checkE(q)};w.append(s,n);o.appendChild(w)});
    const b=document.createElement("button");b.className="main";b.id="chk";b.textContent="تحقق وأرني الحل";b.onclick=()=>checkE(q);o.appendChild(b);
    const c=document.createElement("button");c.className="main sec";c.id="skp";c.textContent="ما أعرف، اعرض الحل";c.onclick=()=>checkE(q,true);o.appendChild(c);
    return}
  let opts;
  if(q[0]=="t"){opts=[["صح ✓",true],["خطأ ✗",false]];o.className="tfw"}
  else{opts=shuf([[q[2],true],[q[3],false],[q[4],false],[q[5],false]]);o.className=""}
  opts.forEach(([t,c])=>{
    const b=document.createElement("button");b.className="opt";b.textContent=t;b.dir="auto";
    b.dataset.c=(q[0]=="t")?(c==q[2]):c;
    b.onclick=()=>pick(b,q);o.appendChild(b)});
}
function pick(b,q){
  const ok=b.dataset.c=="true";
  [...$("ops").children].forEach(x=>{x.disabled=true;if(x.dataset.c=="true")x.classList.add("ok")});
  if(ok)score++;else{b.classList.add("no");wrong.push(q)}
  $("sc").textContent="الصحيح: "+score;
  const n=q[0]=="t"?q[3]:q[6];
  if(n){$("note").textContent=n;$("note").classList.remove("hide")}
  after();
}
function checkE(q,skip){
  let all=true;
  q[2].forEach(([l,a,t],k)=>{const f=$("f"+k);const v=num(f.value);const ok=!skip&&isFinite(v)&&Math.abs(v-a)<=t;if(!ok)all=false;f.disabled=true;f.classList.add(ok?"ok":"no");if(!ok&&!f.value)f.value="؟"});
  $("chk").remove();$("skp").remove();
  if(all)score++;else wrong.push(q);
  $("sc").textContent="الصحيح: "+score;
  $("note").textContent=(all?"✅ إجابتك صحيحة\n\n":"❌ راجع الحل:\n\n")+q[3];$("note").classList.remove("hide");
  after();
}
function after(){$("nx").textContent=i==list.length-1?"عرض النتيجة":"التالي ←";$("nx").classList.remove("hide")}
function next(){i++;if(i<list.length)show();else finish()}
function ans(q){return q[0]=="t"?(q[2]?"صح":"خطأ"):q[0]=="e"?q[2].map(f=>f[1]).join("  و  "):q[2]}
function boom(){const c=["#22d3ee","#a78bfa","#34d399","#fbbf24","#fb7185"];for(let k=0;k<44;k++){const d=document.createElement("div");d.className="cf";d.style.left=Math.random()*100+"vw";d.style.background=c[k%5];d.style.animationDelay=Math.random()*.8+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),3800)}}
function finish(){
  const e=$("end");const p=Math.round(score/list.length*100);
  const prev=parseInt(ld(cur.id)||"0");if(score>prev&&list.length==cur.idx.length)sv(cur.id,score);
  const msg=p>=90?"ممتاز، أسطورة 🏆":p>=70?"كفو، مستواك حلو 👏":p>=50?"قريب، راجع الفروق وعيد 💪":"راجع الفروق وعيد المحاولة 📘";
  const R=70,C=2*Math.PI*R;
  e.innerHTML='<h1 style="text-align:center;margin:0">النتيجة</h1><div class="ring"><svg width="170" height="170" viewBox="0 0 170 170"><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs><circle cx="85" cy="85" r="'+R+'" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="12"/><circle id="rg" cx="85" cy="85" r="'+R+'" fill="none" stroke="url(#gr)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" style="transition:stroke-dashoffset 1.2s ease"/></svg><div><span id="pt"></span><small id="pl"></small></div></div><p id="pm" style="text-align:center;color:var(--mut);margin:0"></p>';
  $("pt").textContent=p+"%";$("pl").textContent=score+" / "+list.length;$("pm").textContent=msg;
  scr("end");
  setTimeout(()=>$("rg").style.strokeDashoffset=C*(1-p/100),60);
  if(p>=80)boom();
  const box=document.createElement("div");
  if(wrong.length){const h=document.createElement("h3");h.textContent="أسئلة غلطت فيها:";box.appendChild(h);
    wrong.forEach(q=>{const d=document.createElement("div");d.className="rev";const a=document.createElement("div");a.dir="auto";a.textContent=q[1];const c=document.createElement("b");c.dir="auto";c.textContent="الصحيح: "+ans(q);d.append(a,c);box.appendChild(d)})}
  e.appendChild(box);
  const add=(t,cls,f)=>{const b=document.createElement("button");b.className="main"+(cls?" "+cls:"");b.textContent=t;b.onclick=f;e.appendChild(b)};
  const done=cur;
  add("إعادة القائمة","",()=>begin(done));
  if(wrong.length)add("راجع أخطائي فقط","sec",()=>{const w=wrong.slice();cur={id:"x",idx:[]};list=shuf(w);i=0;score=0;wrong=[];scr("quiz");show()});
  add("→ القوائم","sec",home);
}
// خلفية الذرات المتحركة
(function(){const c=$("bg"),x=c.getContext("2d");let w,h,P=[];
function rs(){w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(48,Math.floor(w*h/20000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:2+Math.random()*3}))}
function draw(){x.clearRect(0,0,w,h);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1}
for(let a=0;a<P.length;a++){for(let b=a+1;b<P.length;b++){const d=Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y);if(d<140){x.strokeStyle="rgba(120,200,255,"+(.2*(1-d/140))+")";x.beginPath();x.moveTo(P[a].x,P[a].y);x.lineTo(P[b].x,P[b].y);x.stroke()}}
x.fillStyle="rgba(150,180,255,.6)";x.beginPath();x.arc(P[a].x,P[a].y,P[a].r,0,7);x.fill()}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)requestAnimationFrame(draw)}
addEventListener("resize",rs);rs();draw()})();
home();
