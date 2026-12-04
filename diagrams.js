'use strict';
// SVG diagrams for lessons. All hand-drawn top-view course layouts; sizes not to scale.
function lessonDiagram(key){return (window.DGMS&&DGMS[key])?DGMS[key]():''}
window.DGMS=(function(){
const C='#38bdf8',M='#93a1c0',B='#22304d';
const cone=(x,y)=>`<path d="M${x-5} ${y} L${x} ${y-9} L${x+5} ${y} Z" fill="${C}"/>`;
const line=(x1,y1,x2,y2,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${d?M:C}" stroke-width="1.5" ${d?'stroke-dasharray="4 3"':''}/>`;
const lbl=(x,y,t,cls)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls||''}">${t}</text>`;
const svg=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" class="dgm" role="img">${inner}</svg>`;
return{
sprint:()=>svg(400,150,
 lbl(200,20,'مضمار مستقيم — نفس الخط لكل محاولة')+
 line(40,100,360,100)+
 cone(40,100)+cone(360,100)+
 lbl(40,120,'البداية')+lbl(360,120,'خط النهاية','dm')+
 lbl(200,85,'المسافة الرسمية للاختبار مقيسة بشريط لا بالخطوات','dm')+
 lbl(40,60,'وضع ثابت','dm')+`<text x="360" y="60" text-anchor="middle" class="dm">التوقيت يقف عند الصدر</text>`),
illinois:()=>svg(400,230,
 lbl(200,16,'مضمار إلينوي: 10 م طولاً × 5 م عرضاً (المقاسات الرسمية)')+
 cone(200,40)+cone(60,60)+cone(340,60)+
 cone(200,80)+cone(200,120)+cone(200,160)+
 cone(60,200)+cone(340,200)+
 line(200,40,60,60,1)+line(60,60,200,80,1)+line(200,80,200,120,1)+line(200,120,200,160,1)+line(200,160,60,200,1)+line(60,200,340,200,1)+
 lbl(200,215,'يبدأ اللاعب نائماً على بطنه عند المخروط السفلي ثم يتبع المسار','dm')+lbl(330,30,'↑ البداية','dm')),
t505:()=>svg(400,180,
 lbl(200,18,'اختبار 505: 10 م اندفاع + 5 م دوران 180° + 5 م عودة')+
 line(40,120,360,120)+
 cone(40,120)+cone(280,120)+cone(360,120)+
 lbl(40,140,'البداية')+lbl(280,140,'خط الدوران 15 م')+lbl(360,140,'خط 10 م')+
 lbl(160,105,'يندفع 10 م ثم يعود','dm')+
 `<path d="M285 110 A 14 14 0 1 1 285 130" fill="none" stroke="${C}" stroke-width="1.5"/>`+
 lbl(320,90,'دوران 180° على الخط','dm')),
ttest:()=>svg(400,200,
 lbl(200,16,'اختبار T: جري أمامي 9.14 م ثم جانبي 4.57 م لكل جهة ثم رجوع خلفياً')+
 cone(200,170)+cone(200,60)+cone(60,60)+cone(340,60)+
 line(200,170,200,60,1)+line(200,60,60,60,1)+line(200,60,340,60,1)+
 lbl(200,190,'البداية A')+lbl(200,50,'B')+lbl(60,50,'C')+lbl(340,50,'D')+
 lbl(280,120,'A→B أمامياً','dm')+lbl(130,80,'B→C جانباً','dm')+lbl(280,80,'C→D جانباً ثم D→B ثم B→A خلفياً','dm')),
yoyo:()=>svg(400,190,
 lbl(200,16,'يويو المتقطع: جري 2×20 م بإيقاع صوتي ثم تعافٍ نشط 10 ثوانٍ')+
 line(60,80,340,80)+line(60,140,340,140)+
 cone(60,80)+cone(340,80)+cone(60,140)+cone(340,140)+
 lbl(200,70,'مسار الجري 20 م')+lbl(200,160,'مسار التعافي 5 م (مشي/هرولة)','dm')+
 lbl(60,60,'B','dm')+lbl(340,60,'A','dm')+lbl(60,175,'C','dm')+
 lbl(200,105,'A → B → A = شوط واحد، والإيقاع يتسارع تدريجياً','dm')),
beep:()=>svg(400,150,
 lbl(200,16,'اختبار البيب: مكوك 20 م بين خطين مع صافرات تتسارع')+
 line(60,80,340,80)+cone(60,80)+cone(340,80)+
 lbl(60,105,'الخط 1')+lbl(340,105,'الخط 2')+
 lbl(200,65,'20 م')+
 lbl(200,130,'تصل قبل الصافرة أو تُحتسب محاولة فاشلة؛ التوقف بعد فشلتين متتاليتين','dm')),
broad:()=>svg(400,150,
 lbl(200,16,'القفز العريض من الثبات')+
 line(60,110,360,110)+
 `<rect x="60" y="60" width="60" height="50" fill="none" stroke="${B}"/>`+
 lbl(90,90,'قفز')+ lbl(90,130,'من الثبات','dm')+
 `<path d="M120 70 Q 230 20 330 75" fill="none" stroke="${C}" stroke-width="1.5" marker-end="url(#a)"/>`+
 lbl(330,95,'الهبوط بقدمين')+lbl(225,130,'تقاس المسافة من الخط لأقرب كعب','dm')),
vjump:()=>svg(400,190,
 lbl(200,16,'القفز العمودي: الفرق بين أقصى وصول واقفاً وأعلى لمسة قافزاً')+
 line(330,30,330,170)+
 lbl(345,60,'أعلى لمسة','dm')+lbl(345,120,'الوصول واقفاً','dm')+
 line(300,55,330,55,1)+line(300,115,330,115,1)+
 `<path d="M315 115 L 315 55" stroke="${C}" stroke-width="2" marker-end="url(#a)"/>`+
 lbl(260,90,'النتيجة','dm')+
 `<circle cx="200" cy="150" r="16" fill="none" stroke="${C}" stroke-width="1.5"/>`+lbl(200,185,'واقف جانباً للحائط','dm')),
pitch:(zones)=>{const Z={gk:[200,315],cb1:[140,255],cb2:[260,255],lb:[60,230],rb:[340,230],dm:[200,195],cm1:[150,150],cm2:[250,150],am:[200,105],lw:[70,80],rw:[330,80],st:[200,55]};
 let dots='';for(const k in Z){const on=zones.includes(k);dots+=`<circle cx="${Z[k][0]}" cy="${Z[k][1]}" r="${on?11:6}" fill="${on?C:'none'}" stroke="${on?C:M}" stroke-width="1.5"/>`}
 return svg(400,345,`<rect x="30" y="15" width="340" height="315" rx="8" fill="none" stroke="${B}" stroke-width="2"/>`+
 line(30,172,370,172)+`<circle cx="200" cy="172" r="34" fill="none" stroke="${B}" stroke-width="2"/>`+
 `<rect x="120" y="15" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/><rect x="120" y="275" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/>`+dots+
 lbl(200,342,'المراكز المضيئة هي موضوع هذا الدرس (الشكل توضيحي لطريقة 4-2-3-1)','dm'))}
}})();
