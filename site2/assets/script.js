// [السؤال, الخيارات, رقم الإجابة الصحيحة]
const Q=[
["ما المقصود بالاستقامة؟",["فعل كل ما نرغب فيه","الثبات على طاعة الله والابتعاد عن المعاصي","الابتعاد عن الناس","الاهتمام بالمظهر فقط"],1],
["من أمثلة الاستقامة في القول:",["الكذب","الغيبة","الصدق","السخرية من الآخرين"],2],
["من أمثلة الاستقامة في العمل:",["أداء الواجبات بإخلاص","الغش في الاختبار","إهمال الصلاة","الاعتداء على الآخرين"],0],
["ما أثر الاستقامة على النفس؟",["القلق والخوف","الطمأنينة وراحة القلب","الكسل","كثرة المشكلات"],1],
["من الوسائل التي تساعد على الاستقامة:",["صحبة الصالحين","مصاحبة أهل السوء","تضييع الوقت","اتباع الشهوات"],0],
["ماذا يفعل المسلم إذا أخطأ؟",["يستمر في الخطأ","يلوم الآخرين","يتوب إلى الله ويصحح خطأه","يخفي خطأه ويكرره"],2],
["تكون الاستقامة في:",["العبادة فقط","الكلام فقط","السلوك والعمل والقول والعبادة","المدرسة فقط"],2],
["أيُّ التصرفات الآتية يدل على الاستقامة؟",["المحافظة على الصلاة","الغش لمساعدة صديق","الكذب لتجنب العقوبة","الإساءة إلى الوالدين"],0],
["ماذا يفعل الطالب إذا دعاه صديقه إلى الغش؟",["يوافقه حتى لا يغضب","يرفض الغش بأدب","يساعده سرًّا","يخبره بالإجابات"],1],
["الاستقامة تحتاج إلى:",["مراقبة النفس ومحاسبتها","إرضاء الناس دائمًا","ترك النصيحة","اتباع العادات الخاطئة"],0]
];
const app=document.getElementById("app"),track=document.getElementById("track");
let i=0,score=0;
function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
function progress(n){track.innerHTML=Q.map((_,k)=>`<i class="${k<n?"done":""}"></i>`).join("")}
function show(){
  progress(i);app.innerHTML="";
  const [q,opts,a]=Q[i];
  app.append(el("h2",`${i+1}. ${q}`));
  const msg=el("p","");msg.id="msg";msg.setAttribute("aria-live","polite");
  const btns=opts.map((o,k)=>{const b=el("button",o);b.onclick=()=>{
    btns.forEach(x=>x.disabled=true);
    btns[a].classList.add("ok");
    if(k===a){score++;msg.textContent="أحسنت، إجابة صحيحة"}
    else{b.classList.add("no");msg.textContent="إجابة خاطئة، الصحيح: "+opts[a]}
    progress(i+1);
    const n=el("button",i<Q.length-1?"السؤال التالي":"عرض النتيجة");n.id="next";
    n.onclick=()=>{++i<Q.length?show():end()};
    app.append(n);n.focus();
  };return b});
  app.append(...btns,msg);
}
function end(){
  app.innerHTML="";
  app.append(el("h2",`نتيجتك: ${score} من ${Q.length}`),el("p",score>=8?"ممتاز، أتقنت الدرس.":score>=5?"جيد، راجع الدرس ثم أعد المحاولة.":"راجع الدرس وحاول من جديد."));
  const r=el("button","أعد الكويز");r.id="next";r.onclick=()=>{i=score=0;show()};app.append(r);
}
document.getElementById("start").onclick=()=>{
  document.getElementById("home").hidden=true;
  document.getElementById("quiz").hidden=false;
  show();
};
