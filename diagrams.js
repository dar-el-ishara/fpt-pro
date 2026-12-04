'use strict';
// SVG diagrams for lessons. All hand-drawn top-view course layouts; sizes not to scale.
function lessonDiagram(key){return (window.DGMS&&DGMS[key])?DGMS[key]():''}
window.DGMS=(function(){
const C='#38bdf8',M='#93a1c0',B='#22304d';
const cone=(x,y)=>`<path d="M${x-5} ${y} L${x} ${y-9} L${x+5} ${y} Z" fill="${C}"/>`;
const line=(x1,y1,x2,y2,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${d?M:C}" stroke-width="1.5" ${d?'stroke-dasharray="4 3"':''}/>`;
const lbl=(x,y,t,cls)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls||''}">${t}</text>`;
const svg=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" class="dgm" role="img">${inner}</svg>`;

// Animated runner that moves smoothly along each course (SMIL, fully offline).
const RUNFIG='<g stroke="#e8e8e8" stroke-width="2" stroke-linecap="round" fill="none"><circle cx="0" cy="-11" r="3.2" fill="#f76b15" stroke="none"/><path d="M0 -8 L0 -2 M0 -6 L-5 -3 M0 -6 L5 -8 M0 -2 L-4 4 M0 -2 L5 3"/></g>';
// One-way run: fades out at the end so the loop restart is invisible.
const runOnce=(path,dur)=>`<g opacity="0"><animateMotion dur="${dur}s" begin="0.4s" repeatCount="indefinite" rotate="auto" path="${path}" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.03;0.82;0.9;1" dur="${dur}s" begin="0.4s" repeatCount="indefinite"/>${RUNFIG}</g>`;
// Shuttle run: path returns to its start, so the loop is seamless.
const runLoop=(path,dur)=>`<g><animateMotion dur="${dur}s" repeatCount="indefinite" rotate="auto" path="${path}" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1"/>${RUNFIG}</g>`;

return{
sprint:()=>svg(400,150,
 lbl(200,20,'مضمار مستقيم — نفس الخط لكل محاولة')+
 line(40,100,360,100)+
 cone(40,100)+cone(360,100)+runOnce('M40 100 L360 100',3)+
 lbl(40,120,'البداية')+lbl(360,120,'خط النهاية','dm')+
 lbl(200,85,'المسافة الرسمية للاختبار مقيسة بشريط لا بالخطوات','dm')+
 lbl(40,60,'وضع ثابت','dm')+`<text x="360" y="60" text-anchor="middle" class="dm">التوقيت يقف عند الصدر</text>`),
illinois:()=>svg(400,230,
 lbl(200,16,'مضمار إلينوي: 10 م طولاً × 5 م عرضاً (المقاسات الرسمية)')+
 cone(200,40)+cone(60,60)+cone(340,60)+
 cone(200,80)+cone(200,120)+cone(200,160)+
 cone(60,200)+cone(340,200)+
 line(200,40,60,60,1)+line(60,60,200,80,1)+line(200,80,200,120,1)+line(200,120,200,160,1)+line(200,160,60,200,1)+line(60,200,340,200,1)+
 lbl(200,215,'يبدأ اللاعب نائماً على بطنه عند المخروط السفلي ثم يتبع المسار','dm')+lbl(330,30,'↑ البداية','dm')+runOnce('M200 44 L60 62 L200 82 L200 158 L62 198 L336 198',9)),
t505:()=>svg(400,180,
 lbl(200,18,'اختبار 505: 10 م اندفاع + 5 م دوران 180° + 5 م عودة')+
 line(40,120,360,120)+
 cone(40,120)+cone(280,120)+cone(360,120)+
 lbl(40,140,'البداية')+lbl(280,140,'خط الدوران 15 م')+lbl(360,140,'خط 10 م')+
 lbl(160,105,'يندفع 10 م ثم يعود','dm')+
 `<path d="M285 110 A 14 14 0 1 1 285 130" fill="none" stroke="${C}" stroke-width="1.5"/>`+
 lbl(320,90,'دوران 180° على الخط','dm')+runLoop('M44 120 L276 120 L44 120',6)),
ttest:()=>svg(400,200,
 lbl(200,16,'اختبار T: جري أمامي 9.14 م ثم جانبي 4.57 م لكل جهة ثم رجوع خلفياً')+
 cone(200,170)+cone(200,60)+cone(60,60)+cone(340,60)+
 line(200,170,200,60,1)+line(200,60,60,60,1)+line(200,60,340,60,1)+
 lbl(200,190,'البداية A')+lbl(200,50,'B')+lbl(60,50,'C')+lbl(340,50,'D')+
 lbl(280,120,'A→B أمامياً','dm')+lbl(130,80,'B→C جانباً','dm')+lbl(280,80,'C→D جانباً ثم D→B ثم B→A خلفياً','dm')+runLoop('M200 166 L200 64 L64 60 L336 60 L200 64 L200 166',10)),
yoyo:()=>svg(400,190,
 lbl(200,16,'يويو المتقطع: جري 2×20 م بإيقاع صوتي ثم تعافٍ نشط 10 ثوانٍ')+
 line(60,80,340,80)+line(60,140,340,140)+
 cone(60,80)+cone(340,80)+cone(60,140)+cone(340,140)+
 lbl(200,70,'مسار الجري 20 م')+lbl(200,160,'مسار التعافي 5 م (مشي/هرولة)','dm')+
 lbl(60,60,'B','dm')+lbl(340,60,'A','dm')+lbl(60,175,'C','dm')+
 lbl(200,105,'A → B → A = شوط واحد، والإيقاع يتسارع تدريجياً','dm')+runLoop('M336 80 L64 80 L336 80 L336 138 L64 138 L336 80',9)),
beep:()=>svg(400,150,
 lbl(200,16,'اختبار البيب: مكوك 20 م بين خطين مع صافرات تتسارع')+
 line(60,80,340,80)+cone(60,80)+cone(340,80)+
 lbl(60,105,'الخط 1')+lbl(340,105,'الخط 2')+
 lbl(200,65,'20 م')+
 lbl(200,130,'تصل قبل الصافرة أو تُحتسب محاولة فاشلة؛ التوقف بعد فشلتين متتاليتين','dm')+runLoop('M64 80 L336 80 L64 80',4.5)),
broad:()=>svg(400,150,
 lbl(200,16,'القفز العريض من الثبات')+
 line(60,110,360,110)+
 `<rect x="60" y="60" width="60" height="50" fill="none" stroke="${B}"/>`+
 lbl(90,90,'قفز')+ lbl(90,130,'من الثبات','dm')+
 `<path d="M120 70 Q 230 20 330 75" fill="none" stroke="${C}" stroke-width="1.5" marker-end="url(#a)"/>`+
 lbl(330,95,'الهبوط بقدمين')+lbl(225,130,'تقاس المسافة من الخط لأقرب كعب','dm')+runOnce('M124 100 Q 230 30 326 84',2.2)),
vjump:()=>svg(400,190,
 lbl(200,16,'القفز العمودي: الفرق بين أقصى وصول واقفاً وأعلى لمسة قافزاً')+
 line(330,30,330,170)+
 lbl(345,60,'أعلى لمسة','dm')+lbl(345,120,'الوصول واقفاً','dm')+
 line(300,55,330,55,1)+line(300,115,330,115,1)+
 `<path d="M315 115 L 315 55" stroke="${C}" stroke-width="2" marker-end="url(#a)"/>`+
 lbl(260,90,'النتيجة','dm')+
 `<circle cx="200" cy="150" r="16" fill="none" stroke="${C}" stroke-width="1.5"/>`+lbl(200,185,'واقف جانباً للحائط','dm')+runLoop('M315 150 L315 78 L315 150',2.4)),
pushup:()=>svg(400,190,
 lbl(200,18,'تمرين الضغط: الجسم خط مستقيم، النزول بالصدر قرب الأرض ثم الصعود')+
 line(30,150,370,150)+
 lbl(200,170,'اليدان بعرض الكتفين، والجذع مشدود طوال الحركة','dm')+
 `<g><animateTransform attributeName="transform" type="rotate" values="0 320 145;-13 320 145;-13 320 145;0 320 145;0 320 145" keyTimes="0;0.35;0.5;0.85;1" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1"/>`+
 '<line x1="320" y1="145" x2="130" y2="100" stroke="#e8e8e8" stroke-width="3" stroke-linecap="round"/>'+
 '<circle cx="118" cy="96" r="10" fill="#f76b15"/>'+
 '</g>'+
 '<line x1="155" y1="106" x2="155" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 lbl(330,135,'محور أصابع القدمين','dm')),
plank:()=>svg(400,190,
 lbl(200,18,'البلانك: ثبات الجسم مستقيماً على الساعدين وأصابع القدمين')+
 line(30,150,370,150)+
 lbl(200,170,'لا يهبط الحوض ولا يرتفع؛ التنفس طبيعي طوال الزمن','dm')+
 `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>`+
 '<line x1="112" y1="112" x2="312" y2="112" stroke="#e8e8e8" stroke-width="3" stroke-linecap="round"/>'+
 '<circle cx="100" cy="106" r="10" fill="#f76b15"/>'+
 '<line x1="140" y1="114" x2="140" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '<line x1="312" y1="114" x2="318" y2="150" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '</g>'+
 `<g><circle cx="355" cy="55" r="16" fill="none" stroke="#f76b15" stroke-width="2"/><line x1="355" y1="55" x2="355" y2="43" stroke="#f76b15" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 355 55" to="360 355 55" dur="12s" repeatCount="indefinite"/></line></g>`+
 lbl(355,90,'الزمن يتراكم','dm')),
balance:()=>svg(400,200,
 lbl(200,18,'اختبار التوازن على قدم واحدة: ثبات الوضعية أطول زمن ممكن')+
 line(120,170,280,170)+
 lbl(200,192,'العينان مفتوحتان، الذراعان بجانب الجسم أو على الحوض، لكل قدم محاولة','dm')+
 `<g><animateTransform attributeName="transform" type="rotate" values="-3 200 168;3 200 168;-3 200 168" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>`+
 '<line x1="200" y1="168" x2="200" y2="120" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round"/>'+
 '<path d="M200 120 L186 96 M200 120 L214 96 M200 120 L200 84" stroke="#e8e8e8" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 '<path d="M200 120 L176 140" stroke="#93a1c0" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 '<circle cx="200" cy="72" r="9" fill="#f76b15"/>'+
 '</g>'+
 `<g><circle cx="340" cy="60" r="16" fill="none" stroke="#f76b15" stroke-width="2"/><line x1="340" y1="60" x2="340" y2="48" stroke="#f76b15" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 340 60" to="360 340 60" dur="10s" repeatCount="indefinite"/></line></g>`+
 lbl(340,95,'يسجَّل الزمن','dm')),
pitch:(zones)=>{const Z={gk:[200,315],cb1:[140,255],cb2:[260,255],lb:[60,230],rb:[340,230],dm:[200,195],cm1:[150,150],cm2:[250,150],am:[200,105],lw:[70,80],rw:[330,80],st:[200,55]};
 let dots='';for(const k in Z){const on=zones.includes(k);dots+=`<circle cx="${Z[k][0]}" cy="${Z[k][1]}" r="${on?11:6}" fill="${on?C:'none'}" stroke="${on?C:M}" stroke-width="1.5"/>`}
 return svg(400,345,`<rect x="30" y="15" width="340" height="315" rx="8" fill="none" stroke="${B}" stroke-width="2"/>`+
 line(30,172,370,172)+`<circle cx="200" cy="172" r="34" fill="none" stroke="${B}" stroke-width="2"/>`+
 `<rect x="120" y="15" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/><rect x="120" y="275" width="160" height="55" fill="none" stroke="${B}" stroke-width="2"/>`+dots+
 lbl(200,342,'المراكز المضيئة هي موضوع هذا الدرس (الشكل توضيحي لطريقة 4-2-3-1)','dm'))}
}})();

// Numbered step illustrations: one drawn panel per written step (dark/red/orange, Arabic only).
function stepGlyph(kind,x,y){
 var R='#e5484d',O='#f76b15',T='#e8e8e8';
 if(kind==='cone')return '<path d="M'+(x-9)+','+(y+8)+' L'+x+','+(y-10)+' L'+(x+9)+','+(y+8)+' Z" fill="'+O+'"/><rect x="'+(x-12)+'" y="'+(y+8)+'" width="24" height="3" rx="1.5" fill="'+O+'"/>';
 if(kind==='ball')return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="'+T+'" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+R+'"/>';
 if(kind==='watch')return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="'+O+'" stroke-width="2"/><path d="M'+x+','+y+' L'+x+','+(y-6)+' M'+x+','+y+' L'+(x+4)+','+y+'" stroke="'+O+'" stroke-width="2" stroke-linecap="round"/><rect x="'+(x-2)+'" y="'+(y-13)+'" width="4" height="4" fill="'+O+'"/>';
 if(kind==='whistle')return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="'+R+'" stroke-width="2"/><path d="M'+(x+5)+','+(y-5)+' L'+(x+13)+','+(y-9)+' L'+(x+13)+','+(y-3)+' L'+(x+6)+','+y+'" stroke="'+R+'" stroke-width="2" fill="none"/>';
 if(kind==='run')return '<circle cx="'+x+'" cy="'+(y-10)+'" r="3.5" fill="'+T+'"/><path d="M'+x+','+(y-6)+' L'+(x-1)+','+(y+2)+' L'+(x-6)+','+(y+10)+' M'+(x-1)+','+(y+2)+' L'+(x+6)+','+(y+9)+' M'+x+','+(y-4)+' L'+(x-8)+','+y+' M'+x+','+(y-4)+' L'+(x+8)+','+(y-7)+'" stroke="'+T+'" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M'+(x+12)+','+(y+12)+' L'+(x+20)+','+(y+12)+'" stroke="'+R+'" stroke-width="2"/><path d="M'+(x+12)+','+(y+8)+' L'+(x+18)+','+(y+8)+'" stroke="'+R+'" stroke-width="2"/>';
 if(kind==='arrow')return '<path d="M'+(x-12)+','+y+' L'+(x+8)+','+y+' M'+(x+2)+','+(y-6)+' L'+(x+10)+','+y+' L'+(x+2)+','+(y+6)+'" stroke="'+O+'" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
 return '<circle cx="'+x+'" cy="'+(y-9)+'" r="3.5" fill="'+T+'"/><path d="M'+x+','+(y-5)+' L'+x+','+(y+5)+' M'+x+','+(y-2)+' L'+(x-7)+','+(y+2)+' M'+x+','+(y-2)+' L'+(x+7)+','+(y+2)+' M'+x+','+(y+5)+' L'+(x-5)+','+(y+13)+' M'+x+','+(y+5)+' L'+(x+5)+','+(y+13)+'" stroke="'+T+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
}
function stepKindOf(txt){
 if(/مخروط|مخاريط|علامة/.test(txt))return 'cone';
 if(/كرة|بالكرة/.test(txt))return 'ball';
 if(/ساعة|وقت|ثانية|ثواني|دقيقة|توقيت/.test(txt))return 'watch';
 if(/صافرة|إشارة/.test(txt))return 'whistle';
 if(/جري|اركض|سبرينت|يركض|سرعة/.test(txt))return 'run';
 if(/اتجاه|غيّر|التفاف|استدارة|يمين|يسار/.test(txt))return 'arrow';
 return 'player';
}
function wrapAr(t,max){var words=t.split(/\s+/),lines=[],cur='';for(var i=0;i<words.length;i++){var w=words[i];if((cur+' '+w).trim().length>max&&cur){lines.push(cur.trim());cur=w}else cur=cur+' '+w;if(lines.length===3)break}if(cur&&lines.length<3)lines.push(cur.trim());if(lines.length===3&&words.join(' ').length>lines.join(' ').length)lines[2]=lines[2].replace(/…?$/,'')+'…';return lines}
window.stepIllustration=function(steps){
 if(!steps||!steps.length)return '';
 var pw=150,ph=170,gap=10,n=steps.length,W=(pw+gap)*n+gap;
 var s='<svg viewBox="0 0 '+W+' '+(ph+gap*2)+'" xmlns="http://www.w3.org/2000/svg" class="dgm steps-dgm" dir="rtl" role="img" aria-label="رسومات خطوات التمرين مرقمة">';
 for(var i=0;i<n;i++){
  var x=W-gap-(i+1)*pw-i*gap,y=gap;
  s+='<rect x="'+x+'" y="'+y+'" width="'+pw+'" height="'+ph+'" rx="10" fill="#14161d" stroke="#2a2f3a"/>';
  s+='<circle cx="'+(x+pw-20)+'" cy="'+(y+20)+'" r="13" fill="#e5484d"/><text x="'+(x+pw-20)+'" y="'+(y+25)+'" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">'+(i+1)+'</text>';
  s+=stepGlyph(stepKindOf(steps[i]),x+pw/2,y+62);
  var lines=wrapAr(steps[i],16);
  for(var j=0;j<lines.length;j++)s+='<text x="'+(x+pw/2)+'" y="'+(y+105+j*15)+'" text-anchor="middle" font-size="11" fill="#e8e8e8">'+lines[j].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</text>';
 }
 s+='</svg>';
 return s;
};

// After all scripts load, wrap renderLessonBody to append numbered step illustrations after the written steps.
window.addEventListener('load',function(){
 if(typeof renderLessonBody!=='function'||renderLessonBody._stepsWrapped)return;
 var orig=renderLessonBody;
 var wrapped=function(l){
  var html=orig(l);
  if(l&&l.steps&&l.steps.length)html=html.replace(/<ol class="lsteps">[\s\S]*?<\/ol>/,function(m){return m+window.stepIllustration(l.steps)});
  return html;
 };
 wrapped._stepsWrapped=true;
 window.renderLessonBody=wrapped;
});
