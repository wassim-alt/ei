// [السؤال, الخيارات, رقم الإجابة الصحيحة]
const Q=[
["ما ترتيب الحج بين أركان الإسلام؟",["الركن الثاني","الركن الثالث","الركن الرابع","الركن الخامس"],3],
["في أي شهر يُؤدّى الحج؟",["رمضان","شوال","ذو الحجة","محرم"],2],
["ما اسم المكان الذي يقف فيه الحجاج في اليوم التاسع من ذي الحجة؟",["منى","عرفات","مزدلفة","الصفا"],1],
["كم شوطًا يطوف الحاج حول الكعبة؟",["خمسة أشواط","ستة أشواط","سبعة أشواط","ثمانية أشواط"],2],
["بين أي مكانين يسعى الحجاج؟",["منى وعرفات","الصفا والمروة","مكة والمدينة","عرفات ومزدلفة"],1],
["ماذا يُسمّى الدخول في نُسك الحج أو العمرة؟",["التلبية","الإحرام","المبيت","الرمي"],1],
["أين يبيت الحجاج ليلة التاسع من ذي الحجة غالبًا؟",["منى","مزدلفة","عرفات","المسجد النبوي"],0],
["ما العبارة التي يرددها الحجاج عند التلبية؟",["سبحان الله وبحمده","لبيك اللهم لبيك","الله أكبر كبيرًا","رب اغفر لي"],1],
["كم عدد أوجه الإحرام في الحج؟",["وجه واحد","وجهان","ثلاثة","أربعة"],2],
["ما الهدف الأساسي من الحج؟",["التجارة","السياحة","عبادة الله تعالى وطاعته","زيارة الأماكن القديمة"],2]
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
