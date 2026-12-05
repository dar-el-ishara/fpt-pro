// Catalogs: skills, tests, positions, exercises, education. No normative values are included on purpose.
const TECH=[
['ball_control','التحكم بالكرة','Ball control'],['first_touch','اللمسة الأولى','First touch'],['short_pass','التمرير القصير','Short passing'],['long_pass','التمرير الطويل','Long passing'],['pass_acc','دقة التمرير','Passing accuracy'],['dribbling','المراوغة','Dribbling'],['ball_mastery','إتقان الكرة','Ball mastery'],['shoot_acc','دقة التسديد','Shooting accuracy'],['finishing','إنهاء الهجمات','Finishing'],['weak_foot','القدم الضعيفة','Weak foot'],['crossing','العرضيات','Crossing'],['heading','الضربات الرأسية','Heading'],['att_1v1','مواجهة هجومية 1ضد1','1v1 attacking'],['def_1v1','مواجهة دفاعية 1ضد1','1v1 defending']];
const TAC=[
['positioning','التمركز','Positioning'],['spatial','الوعي بالمساحات','Spatial awareness'],['decision','اتخاذ القرار','Decision-making'],['game_iq','فهم اللعبة','Game understanding'],['off_move','التحرك الهجومي','Offensive movement'],['def_pos','التمركز الدفاعي','Defensive positioning'],['pressing','الضغط','Pressing'],['support','مساندة الزملاء','Supporting teammates'],['create_space','خلق المساحات','Creating space'],['trans_ad','التحول من الهجوم للدفاع','Transition attack→defense'],['trans_da','التحول من الدفاع للهجوم','Transition defense→attack'],['comm','التواصل','Communication'],['team','العمل الجماعي','Teamwork']];
const POS=[
['gk','حارس المرمى','Goalkeeper',[['handling','مسك الكرة والتعامل معها','Handling'],['shot_stop','صد التسديدات','Shot stopping'],['distribution','التوزيع بالقدم واليد','Distribution'],['gk_pos','التمركز وزاوية المرمى','Positioning & angles'],['aerial','الكرات العالية','Aerial balls'],['gk_1v1','مواجهة المهاجم وجهاً لوجه','1v1 saving'],['gk_comm','قيادة الدفاع والتواصل','Commanding & communication'],['gk_agility','الرشاقة وسرعة رد الفعل','Agility & reactions']]],
['cb','قلب دفاع','Center back',[['cb_duel','الالتحام والثنائيات','Defensive duels'],['cb_head','الكرات الهوائية','Aerial duels'],['cb_pos','التمركز الدفاعي','Defensive positioning'],['cb_pass','التمرير من الخلف','Build-up passing'],['cb_read','قراءة اللعب والاعتراض','Reading the game'],['cb_cover','التغطية','Covering'],['cb_comm','قيادة خط الدفاع','Organising the line']]],
['fb','ظهير','Fullback',[['fb_def','الدفاع على الجناح','Defending wide'],['fb_over','المساندة الهجومية','Overlap / support'],['fb_cross','العرضيات','Crossing'],['fb_stam','التحمل والتكرار','Stamina & repeat runs'],['fb_1v1','مواجهة 1ضد1','1v1 defending'],['fb_rec','العودة للدفاع','Recovery runs']]],
['dm','ارتكاز دفاعي','Defensive midfielder',[['dm_screen','حماية الدفاع','Screening the back line'],['dm_int','الاعتراض واستخلاص الكرة','Interceptions & tackles'],['dm_pass','التمرير للأمام','Progressive passing'],['dm_pos','التمركز بين الخطوط','Positioning'],['dm_press','الضغط والتغطية','Pressing & cover'],['dm_turn','الاستدارة تحت الضغط','Turning under pressure']]],
['cm','وسط ملعب','Central midfielder',[['cm_pass','التمرير بأنواعه','Passing range'],['cm_ctrl','التحكم في الإيقاع','Tempo control'],['cm_box','الوصول لمنطقة الجزاء','Box-to-box movement'],['cm_vis','الرؤية والتمرير المفتاحي','Vision'],['cm_press','الضغط واستعادة الكرة','Pressing & recovery'],['cm_stam','التحمل','Stamina']]],
['am','وسط مهاجم','Attacking midfielder',[['am_key','التمريرات المفتاحية','Key passes'],['am_between','التحرك بين الخطوط','Movement between lines'],['am_drib','المراوغة في المساحات الضيقة','Close-space dribbling'],['am_shoot','التسديد من خارج المنطقة','Shooting'],['am_press','الضغط من الأمام','Front pressing'],['am_vis','الرؤية','Vision']]],
['w','جناح','Winger',[['w_drib','المراوغة على الأطراف','Wide dribbling'],['w_speed','السرعة بالكرة','Pace with ball'],['w_cross','العرضيات والتمرير العكسي','Crossing & cut-backs'],['w_cut','الدخول للداخل والتسديد','Cutting inside & shooting'],['w_track','العودة والمساندة الدفاعية','Tracking back'],['w_1v1','المواجهة الهجومية','1v1 attacking']]],
['st','مهاجم','Striker',[['st_fin','إنهاء الهجمات','Finishing'],['st_move','التحرك داخل المنطقة','Movement in the box'],['st_hold','حماية الكرة وربط اللعب','Hold-up play'],['st_head','الكرات الرأسية','Heading'],['st_press','الضغط على المدافعين','Pressing defenders'],['st_first','التسديد من لمسة','First-time shooting']]]];
// Physical tests. unit, lower=true means smaller value is better. NO norms.
const TESTS=[
['s5','سرعة','Speed','عدو 5 أمتار','5 m sprint','s',true,'قياس التسارع من الثبات.','Measures acceleration from standing start.','شريط قياس، مخاريط، ساعة توقيت أو بوابات ضوئية.','Tape, cones, stopwatch or timing gates.','حدد خط بداية ونهاية على مسافة 5 م. ينطلق اللاعب من وضع ثابت وراء الخط. سجل أفضل محاولة من 2-3 محاولات مع راحة كافية.','Mark start and 5 m line. Player starts still behind the line. Record the best of 2-3 trials with enough rest.'],
['s10','سرعة','Speed','عدو 10 أمتار','10 m sprint','s',true,'قياس التسارع القصير.','Short acceleration.','شريط قياس، مخاريط، ساعة توقيت.','Tape, cones, stopwatch.','نفس بروتوكول 5 م على مسافة 10 م. استخدم نفس الأرضية والحذاء في كل مرة.','Same as 5 m over 10 m. Use the same surface and footwear each time.'],
['s20','سرعة','Speed','عدو 20 متراً','20 m sprint','s',true,'قياس السرعة بعد التسارع.','Speed after acceleration.','شريط قياس، مخاريط، ساعة توقيت.','Tape, cones, stopwatch.','نفس البروتوكول على 20 م. حافظ على نفس ظروف الطقس والأرضية.','Same protocol over 20 m. Keep weather and surface consistent.'],
['s30','سرعة','Speed','عدو 30 متراً','30 m sprint','s',true,'قياس السرعة القصوى التقريبية.','Approximate maximal speed.','شريط قياس، مخاريط، ساعة توقيت.','Tape, cones, stopwatch.','نفس البروتوكول على 30 م مع إحماء كافٍ. لا تُجرَ الاختبار مع إرهاق.','Same protocol over 30 m after a proper warm-up. Do not test when fatigued.'],
['illinois','رشاقة','Agility','اختبار إلينوي','Illinois Agility Test','s',true,'قياس تغيير الاتجاه والرشاقة.','Change of direction and agility.','مخاريط (8)، شريط قياس، ساعة توقيت.','8 cones, tape, stopwatch.','مضمار بطول 10 م وعرض 5 م مع 4 مخاريط في الوسط. يبدأ اللاعب نائماً على بطنه ثم يجري المسار المحدد. اتبع مصدراً رسمياً لأبعاد المسار قبل الاعتماد على النتائج.','Course 10 m long x 5 m wide with 4 central cones. Player starts prone then runs the set route. Check a formal source for exact layout before relying on results.'],
['t505','رشاقة','Agility','اختبار 505','505 Agility Test','s',true,'قياس تغيير الاتجاه 180 درجة.','180° change of direction.','مخاريط، شريط قياس، ساعة توقيت.','Cones, tape, stopwatch.','يجري اللاعب 10 م للأمام ثم يمر بخط على 15 م، يدور 180° ويعود 5 م. يُسجل زمن آخر 5 م + الدوران. جرّب كل قدم.','Player runs 10 m to build speed, passes the 15 m line, turns 180° and returns 5 m. Time the 5 m in/out. Test each foot.'],
['ttest','رشاقة','Agility','اختبار T','T-test','s',true,'قياس الحركة الجانبية والأمامية والخلفية.','Forward, lateral and backward movement.','4 مخاريط، شريط قياس، ساعة توقيت.','4 cones, tape, stopwatch.','جري للأمام 9.14 م ثم جانباً 4.57 م لكل جهة ثم رجوع خلفي. يجب ألا يتقاطع اللاعب بقدميه.','Run forward 9.14 m then shuffle 4.57 m each way and backpedal. No foot crossing.'],
['yoyo','تحمل','Endurance','يويو للتعافي المتقطع','Yo-Yo Intermittent Recovery','m',false,'قياس القدرة على تكرار الجري المكثف مع تعافٍ قصير.','Ability to repeat high-intensity runs with short recovery.','مخاريط، شريط قياس، ملف الصوت الرسمي للاختبار.','Cones, tape, official test audio.','جري 2×20 م بإيقاع صوتي مع تعافٍ نشط 10 ث. تُسجل المسافة الكلية بالمتر. تأكد من ملاءمة المستوى لعمر اللاعبين.','2×20 m shuttles to audio pacing with 10 s active recovery. Record total distance (m). Make sure the level suits the age group.'],
['beep','تحمل','Endurance','اختبار البيب','Beep (20 m shuttle) Test','lvl',false,'قياس التحمل الهوائي بالجري المكوكي.','Aerobic endurance via shuttle run.','مخاريط، مسافة 20 م، ملف الصوت.','Cones, 20 m course, audio file.','يجري اللاعب بين خطين بعد 20 م مع تسارع الإيقاع الصوتي. يتوقف عند الفشل مرتين متتاليتين. سجل المستوى/الشوط.','Shuttle between two lines 20 m apart with progressively faster beeps. Stop after two consecutive misses. Record level/shuttle.'],
['broad','قفز وقوة','Jumping & power','القفز العريض من الثبات','Standing broad jump','cm',false,'قياس القوة الانفجارية الأفقية للرجلين.','Horizontal explosive leg power.','شريط قياس، أرض غير زلقة.','Tape, non-slip floor.','يقف اللاعب خلف الخط ويقفز بأقصى ما يستطيع بالذراعين ويهبط بثبات. تقاس المسافة من الخط لأقرب كعب. أفضل 3 محاولات.','Stand behind line, jump as far as possible with arm swing, land stable. Measure to the nearest heel. Best of 3.'],
['vjump','قفز وقوة','Jumping & power','القفز العمودي','Vertical jump','cm',false,'قياس القوة الانفجارية العمودية.','Vertical explosive power.','حائط وطباشير أو جهاز قفز، شريط.','Wall and chalk or jump mat, tape.','يقيس اللاعب أقصى ارتفاع وهو واقف ثم يقفز ويلمس الحائط. الفرق بين العلامتين هو النتيجة. أفضل 3 محاولات.','Mark standing reach, jump and touch the wall at the top. Difference is the result. Best of 3.'],
['pushup','قوة وثبات','Strength & stability','ضغط (تكرارات منضبطة)','Push-ups (controlled reps)','reps',false,'قياس قوة الجزء العلوي بوزن الجسم.','Upper body strength (bodyweight).','أرض مستوية.','Flat floor.','تكرارات بأسلوب سليم حتى فقد الشكل الصحيح. اختبار مناسب للعمر فقط، يُراقَب جيداً ولا يُستخدم للمقارنة بين الأعمار.','Reps with good form until form breaks. Age-appropriate only, supervised, not for comparing across ages.'],
['plank','قوة وثبات','Strength & stability','ثبات الجذع (بلانك)','Core stability: plank','s',false,'قياس تحمل عضلات الجذع.','Core endurance.','ساعة توقيت، سجادة.','Stopwatch, mat.','يثبت اللاعب وضع البلانك بجسم مستقيم. يتوقف الوقت عند هبوط الحوض أو انحنائه.','Hold plank with straight body. Stop when hips sag or pike.'],
['balance','قوة وثبات','Strength & stability','التوازن على قدم واحدة','Single-leg balance','s',false,'قياس التوازن الساكن.','Static balance.','ساعة توقيت، أرض ثابتة.','Stopwatch, stable floor.','الوقوف على قدم واحدة وعينان مفتوحتان وذراعان على الجانبين. يتوقف الوقت عند لمس القدم الأخرى للأرض. كل قدم على حدة.','Stand on one foot, eyes open, arms by sides. Stop when other foot touches down. Each foot separately.']];
const STATS=[['min','دقائق اللعب','Minutes played'],['goals','أهداف','Goals'],['assists','تمريرات حاسمة','Assists'],['shots','تسديدات','Shots'],['sot','تسديدات على المرمى','Shots on target'],['passes','تمريرات صحيحة','Passes completed'],['passes_att','محاولات التمرير','Passes attempted'],['drib','مراوغات ناجحة','Successful dribbles'],['rec','استخلاص الكرة','Ball recoveries'],['tackles','تدخلات','Tackles'],['int','اعتراضات','Interceptions'],['def_err','أخطاء دفاعية','Defensive errors'],['key','تمريرات مفتاحية','Key passes']];
// Generic drill suggestions per skill (coach-adaptable, no norms). 
const DRILLS={
ball_control:['تمرير الكرة بين المخاريط بلمستين مع رفع الرأس','Cone weave with two touches, head up'],
first_touch:['استقبال كرات من زميل بتوجيه اللمسة لمساحة محددة','Receiving from a partner, directing the touch to a target space'],
short_pass:['مربع تمرير 4ضد1 في مساحة صغيرة','4v1 rondo in a small grid'],
long_pass:['تمرير طويل بين لاعبين على بعد متزايد نحو منطقة هدف','Long passing between partners at gradually increasing distance to a target zone'],
pass_acc:['تمرير نحو بوابات صغيرة وعدّ المرات الصحيحة','Passing through small gates, count the successes'],
dribbling:['مراوغة بين مخاريط ثم 1ضد1 مع مدافع سلبي','Cone dribbling then 1v1 against a passive defender'],
ball_mastery:['تمارين اللمسات داخل مربع صغير بالقدمين','Ball-mastery touches inside a small box, both feet'],
shoot_acc:['تسديد على زوايا المرمى المحددة بالمخاريط','Shooting at cone-marked goal corners'],
finishing:['إنهاء من تمريرة عرضية أو عكسية بلمسة أو لمستين','Finishing from crosses/cut-backs in one or two touches'],
weak_foot:['تمرير وتسديد بالقدم الضعيفة فقط في تمارين بسيطة','Passing and shooting with the weaker foot only in simple drills'],
crossing:['عرضيات من الجناح نحو مهاجمين في منطقة الجزاء','Crosses from the wing to attackers in the box'],
heading:['ضربات رأسية من كرة ملقاة باليد بوزن كرة مناسب للعمر','Heading from underhand tosses with an age-appropriate ball'],
att_1v1:['1ضد1 هجومي في مساحة ضيقة مع هدف صغير','Attacking 1v1 in a small area with a mini goal'],
def_1v1:['1ضد1 دفاعي: التمركز الجانبي وانتظار اللحظة المناسبة','Defending 1v1: side-on stance and patience'],
positioning:['لعبة تمركز بدون كرة وتصحيح مواقع اللاعبين','Shadow-play positioning with coach corrections'],
spatial:['ألعاب مساحات صغيرة مع أمر بمسح الملعب قبل الاستلام','Small-sided games with a scan-before-receive rule'],
decision:['ألعاب بخيارات متعددة (ملعب صغير بحدود لمسات)','Small-sided games with limited touches forcing choices'],
game_iq:['لعب مباريات مصغرة مع وقف اللعب لطرح أسئلة','Small games with freeze-and-ask coaching'],
off_move:['حركات بدون كرة لتهيئة التمرير داخل نمط هجومي','Off-ball movement patterns to create passing lanes'],
def_pos:['دفاع جماعي بخط ثابت مع تغيير موقع الكرة','Shifting defensive line as the ball moves'],
pressing:['ضغط بعد فقدان الكرة خلال 5 ثوانٍ في لعبة مصغرة','Counter-press after losing the ball in a small game'],
support:['ثلاثيات مساندة بزوايا التمرير','Support triangles creating passing angles'],
create_space:['تحركات استدراج المدافع وفتح المساحة لزميل','Decoy runs to pull defenders and open space'],
trans_ad:['لعبة تحول: عند فقد الكرة الكل يعود للدفاع','Transition game: all recover on turnover'],
trans_da:['لعبة تحول: هجوم سريع عند استخلاص الكرة','Transition game: quick attack on winning the ball'],
comm:['ألعاب تتطلب مناداة الزملاء قبل التمرير','Games requiring calling teammates by name before passing'],
team:['تمارين تعاونية بهدف مشترك ومكافأة الفريق','Cooperative drills with team goals']};
const EDU=[
['eval','كيف نقيّم لاعب كرة القدم','How to evaluate football players',
'قيّم المهارة وهي تُستخدم داخل مواقف لعب حقيقية وليس فقط في تمرين معزول. استخدم نفس المقياس ونفس المعايير في كل مرة، وسجّل التاريخ والظروف. اكتب ملاحظة قصيرة تفسّر الدرجة. قيّم أكثر من مرة قبل أن تبني أي استنتاج.',
'Judge a skill inside real game situations, not only in isolated drills. Use the same scale and criteria each time, and record date and conditions. Add a short note explaining the score. Evaluate more than once before drawing conclusions.'],
['physical','كيف نجري الاختبارات البدنية','How to run physical tests',
'أحمِ اللاعبين جيداً، واستخدم نفس الأرضية والحذاء والوقت من اليوم. وضّح الاختبار وجرّب مرة تعريفية. سجّل أفضل محاولة أو متوسط محاولات بنفس الطريقة دائماً. لا تختبر لاعباً مرهقاً أو مصاباً. لا تفرض اختباراً غير مناسب لعمر اللاعب.',
'Warm up well and keep surface, footwear and time of day consistent. Demonstrate the test and allow a familiarisation trial. Always record best trial or an average the same way. Do not test tired or injured players. Do not use a test that is unsuitable for the age.'],
['interpret','كيف نفسّر بيانات الأداء','How to interpret performance data',
'قارن اللاعب بنفسه عبر الزمن قبل مقارنته بغيره. الأرقام لا تحكي القصة كاملة: اللاعب الصغير يتغير بسرعة بسبب النمو. النتيجة الواحدة قد تتأثر بالنوم والمزاج والطقس. لا يوجد في هذا التطبيق معايير جاهزة لأن المعايير تختلف باختلاف العمر والبيئة.',
'Compare a player with themselves over time before comparing with others. Numbers do not tell the whole story: young players change quickly through growth. A single result can be affected by sleep, mood and weather. This app includes no ready-made norms because norms depend on age and environment.'],
['sw','كيف نحدد نقاط القوة والضعف','How to find strengths and weaknesses',
'انظر إلى المهارات التي تتكرر في أعلى القائمة أو أسفلها عبر عدة تقييمات، وليس تقييماً واحداً. اربط الأرقام بما تراه في المباريات. ابدأ بنقطتين أو ثلاث للتطوير فقط حتى لا يتشتت اللاعب.',
'Look at skills that repeatedly rank at the top or bottom across several evaluations, not a single one. Link numbers to what you see in matches. Pick only two or three development points so the player is not overloaded.'],
['plan','كيف نبني خطة تطوير فردية','How to build an individual development plan',
'حدد هدفاً واحداً واضحاً قابلاً للقياس لكل نقطة ضعف، واختر تمريناً مناسباً، وحدد تاريخاً واقعياً. راجع الهدف أسبوعياً أو شهرياً واكتب التقدم والملاحظات. احتفل بالتحسن الصغير وشارك اللاعب في وضع الهدف.',
'Set one clear measurable goal per weakness, choose a suitable drill and a realistic date. Review weekly or monthly and note progress. Celebrate small improvements and involve the player in setting the goal.'],
['monitor','كيف نتابع تحسن اللاعب','How to monitor improvement',
'قيّم بفاصل زمني منتظم (مثلاً كل شهر أو كل ربع موسم). استخدم نفس الاختبارات. راقب الاتجاه العام وليس القفزات الصغيرة. سجل الحضور لأن الانتظام يؤثر على التطور.',
'Evaluate at regular intervals (for example monthly or each quarter-season). Use the same tests. Watch the overall trend, not small jumps. Track attendance because consistency affects development.'],
['bias','كيف نتجنب أخطاء التقييم الذاتي','How to avoid subjective evaluation errors',
'احذر من تأثير الهالة (لاعب جيد في شيء فنحكم عليه جيداً في كل شيء)، وتأثير الأحدث (الاهتمام بآخر مباراة فقط)، والانحياز للاعبين الأطول أو الأكبر سناً في الفئة (تأثير العمر النسبي)، والتحيز الشخصي. قيّم كل مهارة على حدة، وسجّل ملاحظات محددة، ويفضَّل أن يقيّم مدربان.',
'Beware the halo effect (good at one thing, rated good at everything), recency effect (only the last match counts), relative-age bias (older or bigger players in the group rated higher) and personal bias. Rate each skill separately, write specific notes, and where possible have two coaches rate.'],
['stage','تقييم الأطفال حسب مرحلتهم النمائية','Evaluating children by developmental stage',
'الأطفال ينمون بسرعات مختلفة؛ لاعب يبدو ضعيفاً اليوم قد يتفوق بعد النمو. لا تصنّف طفلاً موهوباً أو غير موهوب من اختبار واحد. ركز على التعلم والمتعة والتحسن الفردي. اختر اختبارات مناسبة للعمر وتجنب الأحمال العالية.',
'Children grow at different speeds; a player who looks weak today may excel after growth. Never label a child talented or untalented from one test. Focus on learning, enjoyment and personal improvement. Choose age-appropriate tests and avoid heavy loads.'],
['privacy','حماية بيانات الأطفال','Protecting children\'s data',
'لا تشارك ملفات اللاعبين علناً. استخدم كلمة مرور قوية، وأعطِ كل مدرب صلاحية فرقه فقط. احصل على موافقة ولي الأمر قبل حفظ الصور أو مشاركة التقارير. احذف بيانات من غادر الأكاديمية عند الطلب.',
'Do not share player files publicly. Use a strong password and give each coach access to their own squads only. Get parent consent before storing photos or sharing reports. Delete data of players who leave when asked.']];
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
'use strict';
const LESSONS={};
// Lesson batch 1: evaluation fundamentals (edu:*). Arabic full lessons; sources listed per lesson were actually read.
Object.assign(LESSONS,{

'edu:eval':{t:'كيف نقيّم لاعب كرة القدم من الصفر',e:'How to evaluate a football player',intro:'التقييم ليس رقماً نعطيه بعد مباراة، بل عملية منظمة تبدأ بتحديد ماذا تريد أن تقيس، وتنتهي بقرار تدريبي يفيد اللاعب. هذا الدرس يشرح العملية كاملة من البداية.',
secs:[
['الفرق بين القياس والاختبار والتقويم','ثلاث كلمات تتكرر كثيراً ويخلط بينها كثير من المدربين. القياس هو الحصول على رقم: زمن عدو، مسافة قفز، عدد تكرارات. الاختبار هو الأداة المنظمة التي نستخدمها لجمع هذا الرقم بشروط محددة. أما التقويم فهو الحكم على القيمة: ماذا يعني هذا الرقم لهذا اللاعب في هذا العمر وهذه المرحلة؟ عندما تسجل زمن عدو 20 متراً فأنت تقيس. عندما تقارنه بنتيجة اللاعب نفسه قبل شهرين وتقرر أن برنامج السرعة يعمل أو يحتاج تعديلاً، فأنت تقوّم. الخطأ الشائع هو التوقف عند الرقم وكأنه هو الهدف، بينما الرقم مجرد مادة خام للقرار.'],
['ماذا نقيّم في لاعب كرة القدم؟','أداء اللاعب ليس شيئاً واحداً. التقسيم العملي المجمع عليه في أدبيات تدريب كرة القدم أربعة جوانب: الجانب الفني (تنفيذ المهارات بالكرة: تمرير، استلام، مراوغة، تسديد)، والجانب التكتيكي (القرارات: متى ولماذا وأين، بدون كرة ومعها)، والجانب البدني (سرعة، رشاقة، تحمل، قوة)، والجانب النفسي والاجتماعي (تركيز، ثقة، تعاون، التزام). التطبيق يغطي الجوانب الأربعة، ومهم أن لا تختزل اللاعب في جانب واحد لأنك تجيد قياسه. لاعب بطيء القراءة للعب لن ينقذه ركض سريع، ولاعب موهوب فنياً لن يظهر إذا كان لا يفهم أين يقف.'],
['قاعدة الذهب: قيّم داخل اللعب لا خارجه','المهارة الحقيقية هي التي تظهر في المباراة تحت ضغط المساحة والوقت والخصم. تمرين تمرير بدون ضغط يخبرك عن القدرة على التنفيذ، لكنه لا يخبرك هل يختار اللاعب التمريرة الصحيحة في اللحظة الصحيحة. لذلك اجعل تقييمك الأساسي من مشاهدة اللاعب في مباريات أو ألعاب مصغرة، واستخدم التمارين المنفصلة للتأكد من تفاصيل فنية محددة فقط.'],
['ثبات المقياس أهم من دقته','لكي تقارن تقييم اليوم بتقييم الشهر القادم يجب أن تكون الظروف واحدة: نفس المقياس (مثلاً من 1 إلى 10)، نفس تعريف كل درجة، نفس طريقة المشاهدة. إذا قيّمت مرة بالانطباع العام ومرة بتركيز على تفصيلة واحدة، فالأرقام غير قابلة للمقارنة ولا معنى للرسم البياني الذي يظهر لك في التطبيق. اكتب ملاحظة قصيرة مع كل تقييم تفسر سبب الدرجة، فهذه الملاحظة هي التي ستحميك من ذاكرتك بعد شهرين.'],
['كم مرة نقيّم؟','التقييم الواحد لقطة، والتقييمات المتكررة هي القصة. تقييم واحد قد يصادف يوماً سيئاً أو نوماً قليلاً أو طفرة نمو. لا تبنِ قراراً على تقييم واحد، بل على اتجاه عبر عدة تقييمات متباعدة بفواصل منتظمة.']],
steps:['حدد الهدف من التقييم قبل أن تبدأ: متابعة تطور؟ اختيار مركز؟ بناء خطة تطوير؟ الهدف يحدد ماذا تقيس وكيف.',
'اختر المهارات التي ستقيمها من قوائم التطبيق (فنية أو تكتيكية أو مهارات مركز) ولا تكثر: الأفضل التركيز على ما ستفيده فعلاً في التدريب.',
'شاهد اللاعب في لعب حقيقي أو لعبة مصغرة، وسجل درجة لكل مهارة على نفس المقياس المتفق عليه.',
'اكتب ملاحظة قصيرة تفسر الدرجات المهمة، خصوصاً الأعلى والأدنى.',
'كرر التقييم بعد فترة تدريبية بنفس الطريقة، وقارن اللاعب بنفسه أولاً قبل أي مقارنة مع غيره.'],
example:'مدرب فريق تحت 13 سنة لاحظ أن جناحه الأيسر يفقد الكرة كثيراً. بدلاً من تقييم انطباعي بعد مباراة واحدة، قيّم مهاراته في لعب 8ضد8 ثلاث مرات خلال شهر: وجد أن المراوغة 8 من 10 لكن التحرك بدون كرة 4 من 10 واتخاذ القرار 4 من 10. الصورة اتضحت: المشكلة ليست في قدمه بل في اختيار متى يراوغ ومتى يمرر. بنى خطة التطوير على القراءة والقرار، وهو ما لم يكن ليظهر لو اكتفى برقم إجمالي واحد.',
mistakes:['تقييم اللاعب كله برقم واحد إجمالي: يخفي الفروق بين المهارات ويضلل قرار التدريب.',
'الحكم من تمرين منفصل فقط: اللاعب قد يبدو ممتازاً بدون ضغط ويختفي في المباراة.',
'تغيير طريقة التقييم كل مرة: تصبح المقارنة عبر الزمن بلا معنى.',
'تقييم كل شيء في كل مرة: يشتت المدرب ويضعف دقة الملاحظة. ركز على ما ستستخدمه.',
'نسيان تسجيل ملاحظة مع الدرجة: بعد شهر لن تتذكر لماذا أعطيته 6 وليس 7.'],
terms:[['القياس','الحصول على قيمة رقمية أو وصفية لصفة ما: زمن، مسافة، عدد، درجة ملاحظة.'],['الاختبار','أداة منظمة بشروط محددة نستخدمها لجمع بيانات القياس.'],['التقويم','إصدار حكم على قيمة النتائج في ضوء الهدف، واتخاذ قرار مبني عليها.'],['المهارة الفنية','تنفيذ حركي مع الكرة: تمرير، استلام، تسديد، مراوغة.'],['المهارة التكتيكية','اختيار القرار المناسب في الموقف المناسب، مع الكرة أو بدونها.']],
src:'كتاب القياس والاختبار بكرة القدم للدكتور حازم نوري كاطع (2020، من مكتبتك على Drive) — الفصل الأول: القياس والاختبار والتقويم في المجال الرياضي. وكتاب Handbook of Soccer Match Analysis (من مكتبتك) في جانب ملاحظة الأداء داخل اللعب.'},

'edu:physical':{t:'كيف نجري الاختبارات البدنية بشكل صحيح',e:'How to run physical tests correctly',intro:'نتيجة اختبار بدني لا تساوي شيئاً إذا لم يُجرَ الاختبار بنفس الطريقة كل مرة. هذا الدرس يشرح الأسس العلمية للاختبار (الصدق والثبات والموضوعية) بلغة عملية، وكيف تجهز يوم الاختبار من الإحماء حتى التسجيل.',
secs:[
['الأسس العلمية الثلاثة للاختبار','أي اختبار جيد يجب أن تتوفر فيه ثلاث صفات. الأولى الصدق: أن يقيس الاختبار فعلاً ما وضع لقياسه، فاختبار عدو 30 متراً يقيس السرعة القصوى لكنه لا يقيس التحمل. الثانية الثبات: أن يعطي الاختبار النتيجة نفسها أو قريباً منها إذا أعيد على اللاعب نفسه في الظروف نفسها. الثالثة الموضوعية: ألا تتغير النتيجة بتغير من يطبق الاختبار، فيحصل اللاعب على الزمن نفسه تقريباً أيّاً كان من يمسك ساعة التوقيت. قبل أن تعتمد على أي رقم اسأل نفسك: هل يقيس هذا الاختبار ما أريد؟ هل أعدته بنفس الطريقة؟ هل حكمي الشخصي تدخل في النتيجة؟'],
['صفة رابعة: التمييز','الاختبار الجيد يفرّق بين مستويات اللاعبين. إذا كان الاختبار سهلاً جداً سينجح الجميع فيه، وإذا كان صعباً جداً سيفشل الجميع، وفي الحالتين لا تتعلم شيئاً. اختر اختبارات تناسب عمر ومستوى مجموعتك بحيث تتوزع نتائجهم بشكل طبيعي: أغلبهم في المنتصف وقلة في الطرفين.'],
['التوحيد هو نصف المعركة','أكبر مصدر لفساد نتائج الاختبارات هو اختلاف الظروف: أرضية مختلفة، حذاء مختلف، وقت مختلف من اليوم، إحماء مختلف، إرهاق من حصة سابقة. اجعل بروتوكولك ثابتاً ومكتوباً: نفس المكان، نفس الأدوات، نفس ترتيب الاختبارات، نفس عدد المحاولات وطريقة حساب النتيجة (أفضل محاولة أو متوسط). سجّل هذه الظروف مع النتيجة لتفسير أي تغير مفاجئ لاحقاً.'],
['الإحماء والتعريف بالاختبار','لا تختبر لاعباً لم يجرب الاختبار من قبل: الجزء الأول من التحسن في أي اختبار جديد هو تعلم الاختبار نفسه وليس تحسن القدرة. أعطِ محاولة تعريفية أو اثنتين قبل التسجيل الرسمي. وأحمِ اللاعبين إحماء عاماً ثم خاصاً مناسباً لطبيعة الاختبار، فالإحماء غير الكافي يخفض الأداء ويرفع خطر الإصابة، والإحماء المرهق يفعل الشيء نفسه.'],
['متى لا تختبر','لا تختبر لاعباً مرهقاً أو عائداً من إصابة أو في يوم شديد الحرارة بلا ترتيب. ولا تستخدم اختباراً لا يناسب المرحلة العمرية: أحمال القوة القصوى والاختبارات المجهدة طويلاً لا تناسب الأطفال الصغار. الاختبار أداة لخدمة اللاعب وليس إثبات قوة للمدرب.']],
steps:['اختر الاختبارات المناسبة لهدفك ولعمر مجموعتك من مكتبة الاختبارات، واقرأ بروتوكول كل اختبار كاملاً قبل يوم التطبيق.',
'جهز الملعب والأدوات مسبقاً: قسّم المسافات بشريط قياس لا بالخطوات، وجهز المخاريط وساعة التوقيت وورقة التسجيل.',
'اشرح الاختبار واعرضه عملياً، ثم أعطِ محاولة تعريفية لكل لاعب.',
'أحمِ المجموعة إحماء موحداً، ثم طبق الاختبارات بترتيب ثابت (السرعة والرشاقة قبل اختبارات التحمل).',
'سجل النتائج فوراً في التطبيق مع التاريخ وأي ملاحظة عن الظروف (أرضية، طقس، إرهاق).',
'كرر الاختبار بعد فترة التدريب بنفس البروتوكول حرفياً لتكون المقارنة صحيحة.'],
example:'مدرب طبق اختبار 505 لتغيير الاتجاه على فريقه في ملعب ترابي، ثم أعاده بعد 8 أسابيع في صالة مغطاة. تحسنت أزمنة الجميع ففرح، لكن التحسن الحقيقي غير معروف: الأرضية المختلفة وحدها تغير الأزمنة. في المرة الثالثة ثبّت المكان والحذاء والإحماء، فصارت النتائج قابلة للتفسير فعلاً.',
mistakes:['قياس المسافات بالخطوات أو بالعين: خطأ في المسافة هو خطأ في كل نتيجة.',
'اختبار لاعبين مرهقين بعد حصة شاقة: تقيس الإرهاق لا القدرة.',
'تغيير عدد المحاولات أو طريقة حساب النتيجة بين مرة وأخرى.',
'البدء باختبار التحمل ثم قياس السرعة بعده: ترتيب الاختبارات يؤثر على النتائج.',
'مقارنة نتائج أطفال في عمر النمو بجداول معيارية لبالغين أو لبيئة مختلفة.'],
terms:[['الصدق','أن يقيس الاختبار الصفة التي وضع لقياسها فعلاً لا صفة أخرى.'],['الثبات','أن يعطي الاختبار النتيجة نفسها تقريباً عند إعادته في الظروف نفسها.'],['الموضوعية','ألا تتأثر النتيجة بشخص المحكم أو طريقته في التقدير.'],['المحاولة التعريفية','تجربة الاختبار قبل التسجيل الرسمي لإزالة أثر التعلم على النتيجة.'],['البروتوكول','الوصف المكتوب الثابت لخطوات الاختبار وأدواته وشروطه.']],
src:'كتاب القياس والاختبار بكرة القدم للدكتور حازم نوري كاطع (من مكتبتك على Drive) — قسم الأسس العلمية للاختبار: الصدق والثبات والموضوعية والتمييز وشروط إجراء الاختبار. وإرشاد عام متعارف عليه حول ترتيب الاختبارات والإعداد لها (كتاب Complete Conditioning for Soccer موجود في مكتبتك للتعمق، ولم أقرأه بعد فلم أعتمد عليه).'},

'edu:interpret':{t:'كيف نفسّر بيانات الأداء دون أن نخدع أنفسنا',e:'How to interpret performance data',intro:'الأرقام لا تكذب لكنها لا تقول الحقيقة كاملة أيضاً. هذا الدرس يعلمك قراءة نتائج لاعبيك بطريقة صحيحة: مع من تقارن، ومتى يكون التغير حقيقياً، ولماذا لا يوجد في هذا التطبيق أرقام معيارية جاهزة.',
secs:[
['قارن اللاعب بنفسه أولاً','أصدق مقارنة هي مقارنة اللاعب بسجلّه هو: هل زمنه اليوم أفضل من زمنه قبل شهرين؟ هل تقييماته الفنية ترتفع عبر الموسم؟ هذه المقارنة الذاتية ثابتة الظروف تقريباً لأن اللاعب هو نفسه. أما مقارنته بلاعب آخر فتتدخل فيها العمر والنمو والخبرة والمركز، فتصبح وصفاً للفروق لا حكماً على القيمة. لذلك صمم التطبيق التقارير حول تطور اللاعب ذاتياً أولاً.'],
['الاتجاه أهم من النقطة الواحدة','نتيجة واحدة تتأثر بعشرات العوامل: النوم، الطقس، المزاج، الحذاء، حتى وقت اليوم. لذلك لا تحتفل بقفزة واحدة ولا تقلق من هبوط واحد. اقرأ الاتجاه العام عبر ثلاث نتائج أو أكثر. الرسم البياني في التطبيق موجود لهذا الغرض بالضبط: أن ترى الخط لا النقطة.'],
['التغير الحقيقي مقابل ضجيج القياس','كل قياس فيه خطأ صغير: توقيت اليد أبطأ من البوابات الضوئية، والمللي ثانية تضيع بين ردة فعل المدرب والمنبه. عندما يتحسن زمن لاعب بمقدار ضئيل جداً فقد يكون هذا ضجيج قياس لا تحسناً حقيقياً. القاعدة العملية: كلما صغرت وحدة القياس (أجزاء الثانية في عدو 10 أمتار) كبر احتمال الضجيج، فاطلب تغيراً أوضح قبل أن تبني عليه استنتاجاً، وأعد القياس للتأكد.'],
['لماذا لا توجد معايير جاهزة في التطبيق','الأرقام المعيارية (جداول تقول ممتاز ومتوسط وضعيف) تُبنى على عينات محددة: عمر محدد، جنس، بلد، مستوى، وحتى طريقة قياس محددة. جدول معياري من أكاديمية أوروبية للمحترفين لا يصلح لأطفال أكاديمية ناشئة، واستخدامه يعطي أحكاماً خاطئة بثقة زائفة. لهذا التزم التطبيق بعدم اختراع معايير: راجع مصدر الاختبار الرسمي إن احتجت جداول معيارية، وتأكد أن عينتها تشبه لاعبيك.'],
['السياق قبل الرقم','قبل أن تفسر أي نتيجة اسأل: هل كان اللاعب سليماً؟ هل في فترة طفرة نمو؟ هل غاب عن التدريب؟ هل لعب مركزاً جديداً؟ رقم بدون سياق قد يقودك لمعاقبة لاعب على طفرة نمو مؤقتة أو مكافأته على ضعف خصوم لا على قوته هو.']],
steps:['افتح تقرير اللاعب وابدأ بالمقارنة الذاتية: أول نتيجة مقابل آخر نتيجة في كل اختبار وتقييم.',
'انظر للاتجاه عبر 3 نقاط زمنية على الأقل قبل أي استنتاج.',
'راجع الملاحظات المسجلة مع النتائج: طقس؟ إرهاق؟ إصابة؟ غياب؟',
'إن رأيت تغيراً صغيراً مريباً، أعد الاختبار في نفس الظروف قبل بناء قرار عليه.',
'حوّل التفسير إلى قرار تدريبي محدد: ما الذي سيستمر وما الذي سيتغير؟'],
example:'حارس مرمى تحت 15 سنة تراجعت نتائج قفزه العمودي وسرعته خلال شهرين. قبل تغيير برنامجه، راجع المدرب قياسات الطول فوجد أن اللاعب في قمة طفرة النمو: الجسم يتغير أسرع من قدرة الجهاز العصبي على التكيف. القرار الصحيح كان الصبر وتعديل التدريب مؤقتاً لا اعتبار النتائج فشلاً.',
mistakes:['الحكم على لاعب من نتيجة واحدة في يوم واحد.',
'مقارنة لاعبين مختلفين في العمر أو المركز أو مرحلة النمو كأنهم نسخ من قالب واحد.',
'اعتبار كل تغير صغير تحسناً أو تراجعاً حقيقياً.',
'استخدام جداول معيارية من مصدر مجهول أو من عينة لا تشبه لاعبيك.',
'نسيان أن أرقام المباريات (أهداف وتمريرات) تتأثر بقوة الخصم وطريقة لعب الفريق كله.'],
terms:[['ضجيج القياس','التذبذب الطبيعي في النتائج الناتج عن أخطاء القياس وعوامل اليوم، وليس عن تغير حقيقي في القدرة.'],['المقارنة الذاتية','مقارنة اللاعب بنتائجه السابقة وهي أصدق أساس للحكم على التطور.'],['الجدول المعياري','جدول يصنف النتائج (ممتاز، متوسط، ضعيف) مبني على عينة محددة؛ لا يصح تعميمه خارجها.'],['العينة','المجموعة التي جمعت منها بيانات الجدول المعياري: عمرها وبيئتها وطريقة قياسها تحدد صلاحيته.']],
src:'كتاب القياس والاختبار بكرة القدم (من مكتبتك) في شروط صدق وثبات القياس، وبحث Lloyd و Oliver (2012) عن نموذج التطور البدني للناشئين (قرأته كاملاً من نسخة مفتوحة) في جانب تأثير النمو والنضج على تفسير النتائج.'},

'edu:sw':{t:'كيف نحدد نقاط القوة والضعف تحديداً صحيحاً',e:'How to identify strengths and weaknesses',intro:'قبل أن تبني خطة تطوير تحتاج أن تعرف من أين تبدأ. هذا الدرس يشرح كيف تستخرج نقاط القوة والضعف من تقييماتك بطريقة منظمة، وكيف تختار ما تعمل عليه أولاً.',
secs:[
['ابحث عن التكرار لا عن المفاجأة','نقطة القوة الحقيقية هي التي تظهر عالياً في تقييمات متكررة وفي مواقف مختلفة، ونقطة الضعف الحقيقية هي التي تتكرر في القاع. مهارة سجلت رقماً منخفضاً مرة واحدة قد تكون يوماً سيئاً. رتّب مهارات اللاعب من الأعلى للأدنى عبر آخر عدة تقييمات، وثق فقط بما يثبت في الطرفين.'],
['اربط الرقم بالمشاهدة','الرقم يخبرك أين المشكلة، والمشاهدة تخبرك ما هي. إذا كانت دقة التمرير منخفضة، شاهد اللاعب: هل الخطأ في ضربة القدم؟ في رفع الرأس؟ في اختيار الهدف؟ كل سبب له تدريب مختلف. التقييم الجيد ينتهي بسؤال (لماذا) وليس فقط (كم).'],
['رتب حسب الأثر لا حسب السهولة','ليس كل ضعف يستحق العمل عليه الآن. اسأل: ما الذي يحد أكثر من أداء اللاعب في مركزه ومبارياته؟ مدافع يعاني في الكرات الهوائية مشكلته أولى بالعمل من ضعفه في المراوغة. اختر نقطتين أو ثلاثاً فقط في كل فترة تطوير: اللاعب الذي يعمل على عشرة أشياء لا يعمل على شيء.'],
['نقاط القوة أيضاً تحتاج خطة','العمل على نقاط القوة ليس رفاهية: المهارة المميزة هي ما سيصنع قيمة اللاعب مستقبلاً. الخطة المتوازنة ترفع ضعفاً مؤثراً وتحمي وتطور قوة مميزة في الوقت نفسه.']],
steps:['افتح رادار المهارات في صفحة اللاعب وراجع آخر 3 تقييمات لا أحدثها فقط.',
'حدد المهارات الثابتة في القمة (قوة) والثابتة في القاع (ضعف).',
'لكل نقطة ضعف مرشحة، شاهد اللاعب في التدريب أو المباراة وحدد السبب الجذري.',
'اختر 2-3 نقاط ضعف ذات أثر مباشر على أداء المركز، ونقطة قوة للتعميق.',
'حوّلها إلى أهداف في خطة التطوير داخل التطبيق مع تاريخ مراجعة.'],
example:'لاعب وسط ارتكاز، تقييماته الثلاثة الأخيرة ثابتة: التمرير القصير 9، الاعتراض 8، لكن التمرير الطويل 5 والاستدارة تحت الضغط 4. المشاهدة أوضحت أنه يستلم بجسم مغلق فيضطر للعب للخلف. السبب الجذري: وضعية الجسم قبل الاستلام، لا قدمه. هدف الخطة: الاستلام بجسم مفتوح تحت ضغط تدريجي، وليس ألف تمريرة طويلة في فراغ.',
mistakes:['بناء الخطة على أحدث تقييم فقط (تأثير الأحدث).',
'علاج العَرَض لا السبب: تمرين تمرير إضافي لمشكلة سببها رفع الرأس.',
'اختيار نقاط سهلة التدريب بدل الأكثر تأثيراً في الأداء.',
'إغراق اللاعب بأهداف كثيرة في وقت واحد.'],
terms:[['السبب الجذري','العامل الأصلي وراء ضعف الأداء، والذي يجب أن يستهدفه التدريب لا العَرَض الظاهر.'],['تأثير الأحدث','ميل المقيّم لترجيح آخر أداء شاهده على حساب السجل الكامل.']],
src:'منهجية مبنية على كتاب القياس والاختبار بكرة القدم (من مكتبتك) في علاقة التقويم بالقياس، وعلى كتاب Soccer Brain (من مكتبتك) في جانب تحليل أسباب القرارات داخل اللعب.'},

'edu:plan':{t:'كيف نبني خطة تطوير فردية تعمل فعلاً',e:'How to build an individual development plan',intro:'خطة التطوير ليست قائمة أمنيات، بل عقد صغير بين المدرب واللاعب: هدف واضح، تمرين مناسب، تاريخ مراجعة. هذا الدرس يشرح بناء الخطة خطوة خطوة من الهدف حتى المراجعة.',
secs:[
['الهدف الجيد قابل للقياس','(حسّن التمرير) ليس هدفاً بل أمنية. الهدف القابل للعمل يحدد ماذا وكم ومتى: (رفع تقييم الاستلام تحت الضغط من 4 إلى 6 على مقياسنا خلال 8 أسابيع). عندما يكون الهدف قابلاً للقياس تعرف هل نجحت خطتك أم تحتاج تغييرها، وهذا هو الفرق بين التطوير المنظم والتدريب العشوائي.'],
['اربط كل هدف بتمرين ووقت','لكل هدف: تمرين أو أسلوب تدريبي محدد، وتكرار أسبوعي واقعي ضمن حصصك، وتاريخ مراجعة. هدف بلا تمرين حبر على ورق، وتمرين بلا تكرار كافٍ لا يصنع تكيفاً. في التطبيق تضيف الهدف في صفحة اللاعب وتربطه بالمهارة والتمرين المقترح وتكتب ملاحظاتك عند كل مراجعة.'],
['أشرك اللاعب في هدفه','البحث والخبرة التدريبية متفقان: اللاعب الذي يشارك في وضع هدفه يلتزم به أكثر. اسأله ما الذي يريد تحسينه، واشرح له لماذا اخترتم هذا الهدف، وكيف ستقيسانه معاً. مع الأطفال اجعل الأهداف بسيطة وقريبة ومحتفىً بها.'],
['راجع وعدّل ولا تجلد','عند تاريخ المراجعة انظر للبيانات: تحسن؟ استمر أو ارفع السقف. لم يتحسن؟ اسأل لماذا قبل أن تغير: غياب؟ تمرين غير مناسب؟ هدف غير واقعي؟ الخطة وثيقة حية تتعدل، وليست حكماً على اللاعب أو عليك.']],
steps:['اختر 2-3 نقاط تطوير من تحليل نقاط القوة والضعف (الدرس السابق).',
'اكتب لكل نقطة هدفاً قابلاً للقياس: مهارة + من درجة إلى درجة + خلال مدة.',
'اختر لكل هدف تمريناً أو أسلوباً تدريبياً وحدد تكراره الأسبوعي.',
'ناقش الهدف مع اللاعب واكتبه في خطة التطوير في التطبيق بتاريخ مراجعة.',
'في المراجعة: قيّم بنفس الطريقة، سجل النتيجة والملاحظة، وقرر: استمرار أو رفع سقف أو تعديل.'],
example:'هدف واقعي لفريق تحت 12 سنة: تحسين اللمسة الأولى باتجاه المساحة خلال 6 أسابيع. التمرين: استقبال من زميل مع توجيه اللمسة لبوابة صغيرة، 10 دقائق في بداية كل حصة (3 حصص أسبوعياً). المراجعة: لعبة مصغرة يحصي فيها المدرب مرات الاستلام الناجح تحت ضغط. بعد 6 أسابيع ارتفع التقييم من 4 إلى 6، فرُفع السقف إلى العمل على الاستلام بظهره للمرمى.',
mistakes:['أهداف عامة لا تقاس: تحسّن، طوّر، اشتغل على.',
'هدف بلا تمرين محدد أو تمرين بلا تكرار كافٍ.',
'فرض الهدف على اللاعب دون شرح أو مشاركة.',
'نسيان موعد المراجعة فتتحول الخطة إلى أرشيف ميت.',
'اعتبار عدم التحسن فشلاً للاعب بدل مراجعة الخطة نفسها.'],
terms:[['الهدف القابل للقياس','هدف محدد بمهارة وقيمة مستهدفة ومدة، بحيث يمكن الحكم على تحققه بيانياً.'],['خطة التطوير الفردية','وثيقة متابعة تجمع أهداف اللاعب وتمارينه ومراجعاته عبر فترة زمنية.'],['المراجعة الدورية','جلسة تقييم مجدولة لقياس أثر الخطة وتعديلها.']],
src:'كتاب القياس والاختبار بكرة القدم (من مكتبتك) في أهمية التقويم المستمر لاتخاذ القرارات، وكتاب Coaching Youth Soccer (من مكتبتك) في جانب مشاركة اللاعبين الصغار وبناء الأهداف المناسبة لأعمارهم.'},

'edu:monitor':{t:'كيف نتابع تحسن اللاعب عبر الموسم',e:'How to monitor player improvement',intro:'المتابعة هي أن تجعل القياس عادة لا حدثاً. هذا الدرس يشرح إيقاع المتابعة الصحيح: متى تقيس، وماذا تقيس كل مرة، وكيف تقرأ الصورة الكاملة للتطور.',
secs:[
['الإيقاع المنتظم يصنع البيانات','قيّم في مواعيد ثابتة معلنة: تقييم فني وتكتيكي كل 4-6 أسابيع مثلاً، واختبارات بدنية في نقاط ثابتة من الموسم (بداية الإعداد، منتصف الموسم، نهايته). المواعيد الثابتة تجعل المقارنة عادلة وتمنع القياس العشوائي عند الحماس أو الأزمة.'],
['نفس الأدوات كل مرة','غيّر الاختبار أو المقياس وقد كسرت خط المقارنة. المتابعة تعني تكرار الشيء نفسه بالطريقة نفسها: نفس الاختبارات، نفس البروتوكول، نفس مقياس الدرجات. التجديد في أدوات القياس يبدأ خطاً جديداً من الصفر.'],
['الحضور جزء من التطور','لاعب يغيب كثيراً سيتطور أبطأ مهما كانت موهبته، ورقم الحضور يفسر كثيراً من فروق التطور بين اللاعبين. سجّل الحضور والمشاركة والجهد في كل حصة؛ هذه البيانات الصغيرة تتحول عند المراجعة إلى تفسيرات حقيقية: لم يتراجع مستواه، بل غاب عن ثلث الحصص.'],
['اقرأ الصورة الكاملة معاً','التطور لا يظهر في رقم واحد: اجمع عند المراجعة اتجاه التقييمات الفنية والتكتيكية، ونتائج الاختبارات البدنية، ونسبة الحضور، وأرقام المباريات. أحياناً يثبت الرقم البدني بينما القراءة التكتيكية تقفز، وهذا تطور أيضاً. لوحة المتابعة في التطبيق تجمع هذه الخطوط لهذا الغرض.']],
steps:['ضع جدول قياس ثابتاً للموسم: تواريخ التقييمات والاختبارات معلنة من البداية.',
'سجّل الحضور والمشاركة والجهد في كل حصة دون استثناء.',
'في كل نقطة مراجعة: نفس الاختبارات ونفس المقياس ونفس طريقة المشاهدة.',
'قارن كل لاعب بخطّه هو: أول نقطة مقابل آخر نقطة، والاتجاه العام.',
'وثّق استنتاجات المراجعة في ملاحظات اللاعب وحدّث خطة التطوير.'],
example:'في مراجعة منتصف الموسم ظهر أن ثلاثة لاعبين ثبتت تقييماتهم الفنية. قبل تغيير التدريب، راجع المدرب الحضور: اثنان منهم غابا عن 40% من الحصص بسبب الدراسة، والثالث حاضر لكن مشاركته وجهده المسجلان انخفضا تدريجياً. مشكلتان مختلفتان تماماً ولهما حلان مختلفان: جدولة الحصص للأولين، وجلسة حوار مع الثالث عن دافعيته.',
mistakes:['القياس عشوائياً عند توفر الوقت فقط: بيانات لا تصلح للمقارنة.',
'تغيير الاختبارات بين مراجعة وأخرى فتفقد خط المقارنة.',
'تجاهل الحضور ثم الدهشة من بطء التطور.',
'تفسير كل ثبات مؤقت على أنه فشل: التطور يتقدم بموجات لا بخط مستقيم.'],
terms:[['نقطة المراجعة','موعد مجدول ثابت تجمع فيه قياسات اللاعبين للمقارنة عبر الزمن.'],['الجهد المُدرك','درجة ذاتية من 1 إلى 10 يقدر بها اللاعب أو المدرب شدة الحصة، وتساعد على متابعة الحمل التدريبي.']],
src:'كتاب القياس والاختبار بكرة القدم (من مكتبتك) في التقويم المستمر، وبحث Lloyd و Oliver (2012) في أهمية المتابعة الروتينية للطول والوزن والمؤشرات البدنية لقراءة النمو مع التطور.'},

'edu:bias':{t:'كيف نتجنب أخطاء التقييم الذاتي',e:'How to avoid subjective evaluation errors',intro:'أخطر عدو للتقييم هو المقيّم نفسه. هذا الدرس يسمي الانحيازات الشائعة بأسمائها ويعطيك أدوات عملية لتقليل أثرها على أحكامك.',
secs:[
['تأثير الهالة','لاعب ممتاز في المراوغة فنمنحه دون وعي درجات عالية في الدفاع والقرارات والانضباط. والعكس: لاعب أخطأ خطأ شهيراً فتلوثت كل تقييماته. العلاج: قيّم كل مهارة على حدة بمعاييرها، وأكمل كل المهارات قبل النظر للصورة العامة، وراجع: هل أعطيت هذه الدرجة لما رأيته في هذه المهارة فعلاً؟'],
['تأثير الأحدث','آخر مباراة تطغى على الموسم كله. لاعب ثابت طيلة شهرين أخطأ في نهائي البطولة فانهار تقييمه. العلاج: التقييمات المتكررة المؤرخة هي الدواء؛ عند المراجعة اقرأ السجل كله قبل الحكم، وهذا ما صممت له صفحات اللاعب في التطبيق.'],
['تأثير العمر النسبي','داخل سنة ميلادية واحدة، الطفل المولود في يناير أكبر جسدياً وذهنياً من المولود في ديسمبر بفارق يقارب العام كاملاً، وهو فارق ضخم في الطفولة. الدراسات على كرة القدم توثق أن اللاعبين المولودين في أشهر السنة الأولى يمثلون نسبة أعلى بكثير في فرق الناشئين والمحترفين، ليس لأنهم أكثر موهبة بل لأنهم أكبر سناً نسبياً فينضجون أبكر ويُختارون أولاً فيحصلون على تدريب أفضل. الخطر: أن نختار الأكبر جسدياً ونحكم على الأصغر نسبياً بأنه أقل موهبة. العلاج: فسّر الفروق البدنية والفنية دائماً في ضوء شهر الميلاد ومرحلة النمو، وأعطِ الأصغر سناً وقتاً وفرص لعب عادلة.'],
['التحيزات الشخصية والتساهل والتشدد','من المدربين من يحبذ اللاعب الاجتماعي، ومنهم من يعاقب الخجول. ومنهم من يقيّم الجميع حول الوسط (التحيز المركزي) أو الجميع أعلى مما يستحقون (التساهل) أو أدنى (التشدد). العلاج: معايير مكتوبة لكل درجة، وملاحظة محددة لكل تقييم، وأن يقيّم مدربان اللاعب نفسه عند الإمكان ثم يناقشا الفروق، فهذا هو معنى الموضوعية في أدبيات القياس.']],
steps:['قبل التقييم راجع معايير كل درجة مكتوبة، وقيّم مهارة مهارة لا لاعباً كاملاً دفعة واحدة.',
'سجّل ملاحظة سلوكية محددة لكل درجة متطرفة: ماذا رأيت بالضبط؟',
'قارن تقييمك بتقييمات سابقة للاعب نفسه لتكشف تأثير الأحدث.',
'عند الحكم على فروق بدنية أو فنية بين أطفال، افحص شهر الميلاد ومرحلة النمو أولاً.',
'اطلب تقييماً ثانياً من مدرب آخر في القرارات المهمة وقارنا معاً.'],
example:'في اختيارات فريق تحت 14 سنة لاحظ المدرب أن قائمته الأولية كلها تقريباً مواليد النصف الأول من السنة. لم يغير القائمة قسراً، لكنه أعاد مشاهدة ثلاثة لاعبين مواليد نهاية السنة كان قد استبعدهم، فوجد أن أحدهم أقل قوة جسدية لكنه أسرعهم قراءة للعب. أعطاه فرصة مع متابعة فردية، وبعد طفرة نموه أصبح من ركائز الفريق.',
mistakes:['تقييم اللاعب ككتلة واحدة بانطباع عام بدل مهارة مهارة.',
'الحكم النهائي بعد مباراة واحدة كبيرة الحدث.',
'اختيار الأكبر جسدياً في سن صغيرة والخلط بين النضج المبكر والموهبة.',
'درجات كلها حول الوسط: تقييم لا يميز لا يفيد.',
'إخفاء معايير الدرجات: ما لا يُعرَّف لا يمكن تثبيته.'],
terms:[['تأثير الهالة','تعميم انطباع سمة واحدة بارزة على بقية صفات اللاعب.'],['تأثير العمر النسبي','ميزة النضج لدى المولودين في الأشهر الأولى من سنة القيد مقارنة بأقرانهم، وتأثيرها في الاختيار والتقييم.'],['التحيز المركزي','ميل المقيّم لتجنب الدرجات المتطرفة وتكديس الجميع حول الوسط.'],['الموضوعية','اتفاق تقييمات محكمين مختلفين على الأداء نفسه، وتقل بالحكم الشخصي وترتفع بالمعايير المكتوبة.']],
src:'مراجعة Soccer and Relative Age Effect (منشورة في Sports، قرأتها من نسخة PMC المفتوحة) لتوثيق تأثير العمر النسبي في كرة القدم، وكتاب القياس والاختبار بكرة القدم (من مكتبتك) في شرط الموضوعية وتقليل التقدير الذاتي للمحكمين.'},

'edu:stage':{t:'تقييم الأطفال حسب مرحلتهم النمائية',e:'Evaluating children by developmental stage',intro:'الطفل ليس بالغاً مصغراً، وتقييمه بمعايير الكبار ظلم علمي. هذا الدرس يشرح النمو والنضج وطفرة النمو وكيف تغير طريقة قراءتك لأداء الناشئين.',
secs:[
['العمر الزمني ليس العمر البيولوجي','طفلان مولودان في الشهر نفسه قد يختلفان في النضج البيولوجي بسنوات: أحدهما دخل طفرة النمو والآخر لم يدخلها بعد. الفروق التي تراها في القوة والسرعة والتحمل في سن 12-15 تعكس النضج بقدر ما تعكس التدريب والموهبة. لهذا يمنع التطبيق تصنيف الأطفال (موهوب/غير موهوب) من تقييم واحد: أنت لا تقيس الإمكانية، بل تقيس نقطة في رحلة نمو لم تكتمل.'],
['طفرة النمو وفترة التخبط','عند قمة سرعة النمو في الطول (ما يسمى PHV) يزداد طول العظام أسرع من تكيف العضلات والتنسيق العصبي، فيمر كثير من اللاعبين بفترة يبدون فيها (أخرقين) بعد أن كانوا متناسقين: تتراجع الرشاقة والتوازن مؤقتاً. المدرب العالمي يتوقع هذا، فيخفف الأحمال عالية الخطورة مؤقتاً ويحافظ على ثقة اللاعب ولا يحكم عليه في هذه الفترة.'],
['تابع النمو نفسه','توصي نماذج تطور الناشئين بقياس الطول والوزن بشكل روتيني كل بضعة أشهر لأن منحنى نمو الطفل يخبرك أين هو من طفرته. رقم بسيط (الطول كل 3 أشهر) يفسر كثيراً من تقلبات الأداء ويحمي اللاعب من أحكام خاطئة وأحمال غير مناسبة.'],
['النوافذ الحساسة بحذر','شاع في أدبيات التدريب الحديث عن (نوافذ فرصة) يكون فيها الجسم أكثر استجابة لتدريب صفة معينة في عمر معين. البحث نفسه الذي نشر هذه الفكرة يحذر من أن الأدلة الطويلة عليها محدودة، فلا تبنِ عليها قرارات حاسمة. القاعدة الآمنة مع الأطفال: تنويع حركي غني ومهارات متعددة ومتعة، وتخصيص تدريجي متأخر لا مبكر.'],
['التخصص المبكر','إبقاء الطفل في مركز واحد ومهارة واحدة من سن صغيرة يضيق تعلمه ويرفع خطر الملل وإصابات الإجهاد المتكرر. أدبيات تنشئة الناشئين تميل لتجربة عدة مراكز ورياضات في الطفولة، مع تثبيت تدريجي في المراهقة. عند تقييم طفل صغير قيّم أساسيات الحركة واللعب قبل أي شيء مركزي التخصص.']],
steps:['سجّل تاريخ ميلاد كل لاعب بدقة، وعند تفسير أي فجوة أداء افحص شهر الميلاد أولاً.',
'قس الطول والوزن كل 3 أشهر وسجلهما: القفزات في الطول تفسر التراجع المؤقت في التناسق.',
'في فترة طفرة النمو: خفف الأحمال الانفجارية المركزة مؤقتاً، وأكّد على اللاعب أن هذا طبيعي وعابر.',
'قيّم الأطفال على التعلم والجهد والتحسن الفردي لا على مقارنات بأقران أنضج.',
'نوّع المراكز والمهارات في الطفولة، واجعل التخصص قراراً متدرجاً في المراهقة.'],
example:'فريق تحت 13 سنة: أفضل لاعبيه في بداية الموسم كان الأطول والأقوى، وكان أكبر زملائه نمواً. بنهاية الموسم، وبعد أن بدأ زملاؤه طفراتهم، تقلصت الفروق كثيراً. المدرب الذي فهم النمو لم يبنِ أحكاماً نهائية في سبتمبر: وثّق، وتابع، وأبقى الفرص موزعة، فلم يخسر مواهب تأخرت طفرتها.',
mistakes:['الحكم على طفل بمعايير البالغين أو بمقارنات مع من أنضج منه.',
'تفسير التراجع المؤقت أثناء طفرة النمو على أنه تخلف أو كسل.',
'تصنيف الأطفال موهوب وغير موهوب من تقييم في سن مبكرة.',
'أحمال قوة قصوى واختبارات مجهدة طويلاً في سن صغيرة.',
'تثبيت الطفل في مركز واحد من سن مبكرة جداً.'],
terms:[['العمر البيولوجي','درجة نضج الجسم الفعلية، والتي قد تتقدم أو تتأخر عن العمر الزمني بسنوات في الطفولة.'],['PHV قمة سرعة النمو في الطول','المرحلة التي يبلغ فيها معدل الزيادة في الطول أقصاه أثناء المراهقة، ويستخدم مؤشراً على مرحلة النضج.'],['النضج المبكر والمتأخر','دخول طفرة النمو قبل أو بعد متوسط الأقران، وهو فرق توقيت لا فرق موهبة.'],['التخصص المبكر','حصر الطفل في رياضة أو مركز أو مهارة واحدة في سن صغيرة، وترتبط بمخاطر بدنية ونفسية موثقة.']],
src:'بحث Lloyd و Oliver (2012) The Youth Physical Development Model (قرأته كاملاً من نسخة مفتوحة) للنمو والنضج وPHV ونقد نوافذ الفرصة، ومراجعة Soccer and Relative Age Effect (نسخة PMC المفتوحة) لتأثير توقيت الميلاد، وكتاب Coaching Youth Soccer (من مكتبتك) لمبادئ تنشئة الصغار.'},

'edu:privacy':{t:'حماية بيانات الأطفال في التطبيق',e:'Protecting children data',intro:'بيانات اللاعبين الصغار (أسماء، صور، تقييمات، تواريخ ميلاد) بيانات حساسة أخلاقياً قبل أن تكون قانونياً. هذا الدرس يجمع قواعد الحماية العملية داخل التطبيق وخارجه.',
secs:[
['ما الذي نحميه ولماذا','تقييم طفل وصورته وتاريخ ميلاده وحضوره معاً تشكل ملفاً شخصياً كاملاً عن قاصر. تسريبه أو تداوله بلا ضابط قد يضر الطفل: تقييمات سلبية تنتشر، أو صور تُستخدم خارج سياقها، أو بيانات تقع لغير أهلها. القاعدة: عامل ملف الطفل كما تحب أن يُعامل ملف ابنك.'],
['حدود التطبيق التي يجب أن تعرفها','بيانات التطبيق محفوظة محلياً على جهازك ومحمية بكلمة مرور وقفل تلقائي، ولا تُرسل لأي خادم. لكن التخزين المحلي غير مشفر تشفيراً كاملاً على مستوى قاعدة البيانات، ومن يملك جهازك المفتوح يملك البيانات. لذلك: كلمة مرور قوية للتطبيق، وقفل شاشة للجهاز نفسه، ولا تشارك الجهاز بلا وعي.'],
['الصلاحيات داخل الأكاديمية','ليس كل مدرب يحتاج رؤية كل اللاعبين. التطبيق يقيد المدرب بفرقه المسندة إليه فقط، والمدير هو من يسند الفرق. التزم بمبدأ أقل صلاحية لازمة: من لا يحتاج بيانات فريق لا تُعطَ له.'],
['موافقة أولياء الأمور والمشاركة','قبل حفظ صور الأطفال أو مشاركة تقاريرهم مع أي طرف خارجي، احصل على موافقة ولي الأمر. التقارير المشتركة كملفات أو روابط تخرج من حماية التطبيق تماماً، فشاركها مع المعني فقط (ولي الأمر، مدرب اللاعب) لا في مجموعات عامة.'],
['حق النسيان','من غادر الأكاديمية وطلب ولي أمره حذف بياناته، احذفها: اللاعب وتقييماته وصورته وسجلاته. التطبيق يتيح حذف اللاعب وبياناته، والنسخ الاحتياطية القديمة التي تشمله يجب أن تحذف أو تحدث أيضاً.']],
steps:['أنشئ لكل مدرب حسابه الخاص ولا تتشاركوا حساباً واحداً.',
'أسند لكل مدرب فرقه فقط من صفحة الفرق.',
'فعّل كلمة مرور قوية وقفل شاشة الجهاز، ولا تعطل القفل التلقائي.',
'اطلب موافقة مكتوبة من أولياء الأمور لحفظ الصور ومشاركة التقارير.',
'عند خروج لاعب: احذف بياناته عند الطلب، وراجع النسخ الاحتياطية المشتركة.'],
example:'مدرب شارك تقرير لاعب في مجموعة واتساب تضم كل أولياء الأمور للاحتفاء بتحسنه. ولي أمر لاعب آخر في المجموعة استاء: لماذا يعرف الجميع تقييمات ابني بالمقارنة؟ القاعدة الصحيحة: التقارير الفردية ترسل فردياً، والاحتفاء الجماعي يكون بالجهد والالتزام لا بأرقام الأداء.',
mistakes:['حساب واحد مشترك لكل مدربي الأكاديمية.',
'مشاركة تقارير فردية في مجموعات عامة.',
'حفظ صور الأطفال بلا موافقة ولي الأمر.',
'جهاز بلا قفل شاشة عليه ملفات قاصرين.',
'نسيان النسخ الاحتياطية القديمة عند حذف بيانات لاعب.'],
terms:[['أقل صلاحية لازمة','مبدأ أمني: لا تُعطِ أي مستخدم إلا الوصول الذي يحتاجه لعمله فقط.'],['القفل التلقائي','خاصية التطبيق التي تقفل الجلسة بعد 10 دقائق من عدم النشاط.'],['الموافقة المستنيرة','موافقة ولي الأمر بعد فهم ما سيحفظ ولماذا ومع من سيشارك.']],
src:'إرشاد عام من مبادئ حماية بيانات القاصرين المتعارف عليها، مطبق على خصائص هذا التطبيق تحديداً (تخزين محلي، حسابات، صلاحيات فرق). لم يعتمد على مصدر خارجي معين.'}

});
'use strict';
// Lesson batch 2: physical tests (test:*). Each lesson: why, what it measures, exact protocol, execution tips, mistakes, terms, honestly-read sources.
Object.assign(LESSONS,{

'test:s5':{t:'درس اختبار عدو 5 أمتار',e:'5 m sprint',dgm:'sprint',intro:'أقصر اختبارات السرعة: يقيس التسارع من الثبات، أي قدرة اللاعب على الانطلاق في أول خطوات، وهي القدرة التي تقرر كثيراً من المواجهات داخل المباراة.',
secs:[
['ماذا يقيس بالضبط؟','في أول 5 أمتار لا يصل اللاعب إلى سرعته القصوى بعد؛ ما يقيسه الاختبار هو القوة الانفجارية للانطلاق وكفاءة الخطوات الأولى: زاوية ميل الجسم، دفع الأرض، وسرعة التبديل. لاعب يتفوق في 5 أمتار يكسب كرة مشتركة قبل أن تبدأ المنافسة الحقيقية على السرعة.'],
['لماذا يهم مدرب الأكاديمية؟','أغلب أحداث السرعة في مباريات الناشئين تحدث في مسافات قصيرة جداً: انقضاض على كرة، هروب من رقيب، تدخل دفاعي. رقم 5 أمتار عبر الزمن يخبرك هل تدريب الانطلاق يجدي، وهو أكثر حساسية للتحسن من المسافات الأطول في هذه الفئة.'],
['دقة القياس هنا أصعب','لأن الزمن كله قصير جداً، فإن خطأ التوقيت اليدوي (جزء من الثانية بين رؤية الحركة وضغط الزر) يشكل نسبة كبيرة من النتيجة. لذلك: نفس الموقّت في كل مرة، وقف عند خط النهاية لا عند البداية، وشغّل الساعة على أول حركة لا على صوت. واعتبر الفروق الصغيرة جداً ضجيج قياس لا تطوراً.']],
steps:['قس 5 أمتار بشريط قياس على أرض مستوية غير زلقة، وعلّم خطي البداية والنهاية بمخروطين.',
'أحمِ اللاعبين إحماء عاماً ثم انطلاقات قصيرة تدريجية.',
'يقف اللاعب خلف خط البداية بوضع ثابت، ويبدأ متى شاء (أو بإشارة، لكن ثبّت الطريقة دائماً).',
'سجل أفضل زمن من 2-3 محاولات مع راحة كاملة بينها (دقيقتان تقريباً).',
'سجل في التطبيق مع ملاحظة الأرضية والحذاء إن تغيرا.'],
example:'بعد 6 أسابيع من تدريب الانطلاق (سقوط أمامي متحكم ثم انطلاق، وخطوات أولى قصيرة سريعة) تحسن زمن أغلب الفريق في 5 أمتار بينما لم يتغير زمن 30 متراً تقريباً. قراءة صحيحة: التدريب أصاب هدفه في التسارع، وبرنامج السرعة القصوى لم يبدأ بعد.',
mistakes:['تشغيل الساعة بالصوت: يضيف زمن ردة فعل اللاعب للإشارة إلى النتيجة.',
'مقارنة نتائج قيست بأيدٍ مختلفة أو على أرضية مختلفة.',
'الاكتفاء بمحاولة واحدة: البداية مهارة تتعلمها خلال المحاولات نفسها.',
'تفسير فرق ضئيل جداً كتطور حقيقي؛ في هذا الزمن القصير الضجيج كبير نسبياً.'],
terms:[['التسارع','معدل زيادة السرعة من الثبات، وهو ما يقيسه هذا الاختبار لا السرعة القصوى.'],['زمن ردة الفعل','الفاصل بين الإشارة وأول حركة؛ يستبعد من القياس عند البدء بالحركة الذاتية.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في شروط صدق وثبات القياس، وإرشاد عام متعارف عليه لبروتوكولات اختبارات السرعة القصيرة. لا توجد أرقام معيارية هنا قصداً.'},

'test:s10':{t:'درس اختبار عدو 10 أمتار',e:'10 m sprint',dgm:'sprint',intro:'يمتد قياس التسارع إلى 10 أمتار ليشمل الخطوات الأولى والانتقال نحو السرعة. يكمل اختبار 5 أمتار: من يتفوق في 5 ويتخلف في 10 مشكلته في استكمال التسارع لا في الانطلاق.',
secs:[
['ما الفرق بينه وبين 5 أمتار؟','الخمسة أمتار الأولى انطلاق شبه كامل؛ بين 5 و10 أمتار يبدأ الجسم في الاعتدال التدريجي وتطول الخطوات. تشغيل الاختبارين معاً يقسم قدرة اللاعب إلى مرحلتين: الانطلاق (0-5) واستكمال التسارع (5-10)، ولكل مرحلة تدريب مختلف.'],
['كيف تستخدمه في المتابعة؟','سجله مع 5 أمتار في نفس الجلسة ونفس المحاولة إن أمكن (بوابات أو توقيت مقطعي)، أو كاختبار منفصل بنفس البروتوكول. التطبيق يرسم لك خط كل اختبار عبر الزمن: ابحث عن اتجاه لا عن رقم منفرد.'],
['مع الأطفال','في السن الصغيرة لا تكثر من تكرار الاختبارات القصوى في جلسة واحدة: المحاولات الانفجارية الكاملة مجهدة عصبياً وعضلياً. محاولتان أو ثلاث كافية، والهدف المتابعة لا المنافسة اليومية.']],
steps:['نفس مضمار وبروتوكول اختبار 5 أمتار لكن بمسافة 10 أمتار.',
'إحماء تدريجي ينتهي بانطلاقتين قصيرتين غير كاملتين.',
'2-3 محاولات براحة كاملة، وسجل الأفضل.',
'سجل النتيجة مع نتيجة 5 أمتار لتفسير مرحلة التسارع كاملة.'],
example:'لاعب أرقامه: 5 م في صدارة الفريق، لكن 10 م في الوسط. التفسير: ينطلق بقوة ثم يعتدل مبكراً جداً ويقصر خطواته. التدريب المناسب: انطلاقات من أوضاع مختلفة (ركوع، جلوس، دوران) مع التركيز على استمرار الدفع حتى 15 متراً.',
mistakes:['اعتباره بديلاً عن 30 متراً: لا يقيس السرعة القصوى.',
'تغيير وضعية البدء بين المرات (وقوف/انحناء) فتتغير النتائج لسبب غير التدريب.',
'محاولات كثيرة متتالية براحة قصيرة: تقيس التحمل لا التسارع.'],
terms:[['استكمال التسارع','المرحلة بعد الخطوات الأولى حيث يستمر بناء السرعة نحو القصوى.'],['الراحة الكاملة','فاصل كافٍ بين المحاولات لاستعادة الجهاز الطاقي السريع، حتى لا تتدنى المحاولات التالية بالإرهاق.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في الأسس العلمية للاختبار، وإرشاد عام متعارف عليه لبروتوكولات السرعة. لا معايير جاهزة قصداً.'},

'test:s20':{t:'درس اختبار عدو 20 متراً',e:'20 m sprint',dgm:'sprint',intro:'المسافة الوسطى بين التسارع والسرعة القصوى، ومن أكثر اختبارات السرعة شيوعاً في كرة القدم لأنها تقارب مسافات كثيرة من أحداث اللعب الحقيقية.',
secs:[
['ماذا يقيس؟','عند 20 متراً يكون معظم اللاعبين قد تجاوزوا مرحلة الانطلاق إلى سرعة قريبة من القصوى. يقيس الاختبار مزيجاً من التسارع والسرعة، ولذلك هو مؤشر عام جيد لسرعة اللعب، لكنه لا يفصل بين المرحلتين: لهذا يكمله 5 و10 أمتار للتسارع و30 متراً للسرعة القصوى.'],
['العلاقة بالمباراة','مسافات الجري الحاسم في كرة القدم (مطاردة كرة طولية، انطلاقة جناح، عودة دفاعية) تتركز غالباً في نطاق 10-30 متراً، فنتيجة 20 متراً قريبة وجاهية من مطالب اللعب، وتصلح مؤشراً لمتابعة برامج السرعة.'],
['التوحيد شرط','ثبّت: الأرضية، الحذاء، وضع البدء، وقت اليوم، وحالة الإحماء. زمن 20 متراً يتأثر بكل هذه العوامل بمقادير قد تفوق أثر أسابيع من التدريب، فأي تغيير في الظروف يفسد المقارنة.']],
steps:['قس 20 متراً بشريط على خط مستقيم وعلّم الطرفين.',
'إحماء كامل ينتهي بانطلاقات تدريجية.',
'يبدأ اللاعب من ثبات خلف الخط، ويسجل أفضل زمن من 2-3 محاولات براحة كاملة.',
'سجل في التطبيق مع نتائج 5 و10 و30 متراً لقراءة ملف السرعة كاملاً.'],
example:'خلال فترة الإعداد تحسن زمن 20 متراً للفريق تدريجياً، ثم ثبت ثلاث جلسات قياس متتالية رغم استمرار تدريب السرعة. قرأ المدرب الثبات كإشارة لنقل التركيز من السرعة إلى الرشاقة بدل زيادة الحمل بلا فائدة، وهي قراءة لا تتاح بدون متابعة منتظمة.',
mistakes:['قياسه وحده والحكم على سرعة اللاعب كاملة منه.',
'إجراؤه في نهاية حصة مرهقة: تقيس الإرهاق لا السرعة.',
'تبديل الأحذية أو الأرضية بين القياسات دون تدوين ذلك.'],
terms:[['السرعة القصوى','أعلى سرعة يبلغها اللاعب، وتقاس عملياً بمسافات أطول (30 متراً فأكثر) أو بمقاطع طيران.'],['ملف السرعة','قراءة نتائج 5 و10 و20 و30 متراً معاً لفهم أين تكمن قوة اللاعب وضعفه عبر مراحل السرعة.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في أسس الاختبار، وإرشاد عام متعارف عليه. لا معايير جاهزة قصداً.'},

'test:s30':{t:'درس اختبار عدو 30 متراً',e:'30 m sprint',dgm:'sprint',intro:'أطول اختبارات السرعة في المكتبة: أقرب قياس عملي للسرعة القصوى لدى لاعب كرة القدم، ويحتاج إحماء أدق لأن خطورته على العضلة الخلفية أعلى.',
secs:[
['لماذا 30 متراً؟','السرعة القصوى لا تظهر في 10 أمتار؛ يحتاج معظم اللاعبين مسافة أطول لبلوغها. زمن 30 متراً يعكس السرعة القصوى التقريبية، وبعض المدربين يقيسون مقطع الطيران (20-30 متراً) منفصلاً لعزل السرعة القصوى عن التسارع، وهذا ممكن بنفس المضمار مع توقيت مقطعي.'],
['السلامة أولاً','الجري بسرعة قصوى من أكثر الأنشطة إجهاداً للعضلة الخلفية للفخذ. إحماء ناقص أو عودة متسرعة من إصابة مع اختبار 30 متراً وصفة شائعة للإصابة. لا تختبر لاعباً لم يتدرج في التدريب على سرعات عالية، وأوقف الاختبار عند أي شد.'],
['الاستدلال منه','قارن زمن 30 متراً مع 20 متراً: لاعب قوي في 20 ضعيف نسبياً في 30 يحتاج عملاً على السرعة القصوى (تدريب سرعات عالية متدرج)، ومن يعكس ذلك يحتاج عملاً على التسارع.']],
steps:['قس 30 متراً بشريط، وإن أمكن علّم علامة عند 20 متراً لقياس مقطع الطيران.',
'إحماء أطول من اختبارات التسارع: جري تدريجي وانطلاقات متصاعدة حتى 90% قبل القياس.',
'محاولتان أو ثلاث براحة كاملة (3 دقائق أو أكثر).',
'سجل الأفضل، وأوقف فوراً عند أي ألم أو شد.'],
example:'قبل الموسم: فريق يتفوق في 10 أمتار على مستوى المنطقة لكنه يخسر الانطلاقات الطويلة في المباريات. أظهر 30 متراً أن السرعة القصوى هي الفجوة، فأضيفت وحدات سرعة قصوى متدرجة مرة أسبوعياً، وتحسنت أزمنة 30 متراً خلال الإعداد دون إصابات لأن التدرج كان محكماً.',
mistakes:['اختبار لاعبين صغار أو غير مدربين على السرعات العالية بلا تدرج مسبق.',
'إحماء شكلي سريع قبل جري قصوى.',
'تجاهل شكوى شد خفيف واستكمال المحاولات.',
'مقارنة أزمنة قيست في حرارة الظهيرة بأخرى قيست مساءً.'],
terms:[['مقطع الطيران','الجزء من العدو بعد بلوغ السرعة القصوى (مثلاً 20-30 متراً)، يقيس السرعة القصوى معزولة عن التسارع.'],['العضلة الخلفية للفخذ','المجموعة العضلية الأكثر تعرضاً للإصابة في الجري الأقصى، وسبب تشديد الإحماء قبل هذا الاختبار.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في شروط إجراء الاختبار وأمانه، وإرشاد عام متعارف عليه لاختبارات السرعة القصوى. لا معايير جاهزة قصداً.'},

'test:illinois':{t:'درس اختبار إلينوي للرشاقة',e:'Illinois agility test',dgm:'illinois',intro:'من أشهر اختبارات الرشاقة في العالم: مضمار يجمع الجري الأمامي والانعراج والالتفاف حول المخاريط، فيقيس قدرة اللاعب على تغيير اتجاهه بسرعة مع التحكم في جسمه.',
secs:[
['ماذا يقيس؟','الرشاقة في كرة القدم ليست سرعة أرجل فقط، بل كبح وإعادة تسارع وتغيير اتجاه مع ثبات الجسم. إلينوي يجمع هذه العناصر في مسار واحد: جري مستقيم، التفاف ضيق، وانعراجات متتابعة. لذلك نتيجته ترتبط بقدرة اللاعب في المواقف المزدحمة داخل اللعب أكثر من اختبارات السرعة المستقيمة.'],
['المضمار الرسمي','المضمار مستطيل طوله 10 أمتار وعرضه 5 أمتار، بأربعة مخاريط للزوايا وأربعة في الوسط على خط الطول بمسافات متساوية 3.3 متر. يبدأ اللاعب نائماً على بطنه ويداه بجانب كتفيه عند مخروط البداية، ثم يجري المسار المرسوم: للأعلى، التفاف حول أعلى مخروط، انعراج بين مخاريط الوسط ذهاباً وإياباً، ثم التفاف أخير وعدو حتى خط النهاية. ارسم المسار من مصدره الرسمي قبل أول تطبيق، والتزم به حرفياً كل مرة.'],
['التعلم يؤثر على النتيجة','المسار معقد، وأول تحسن في النتيجة يكون غالباً من حفظ المسار لا من تطور الرشاقة. أعطِ محاولة تعريفية أو اثنتين مشياً ثم هرولة قبل التسجيل، ولا تقارن نتائج لاعب خبير بالمسار بلاعب يجربه أول مرة.']],
steps:['علّم المستطيل 10×5 أمتار والمخاريط الأربعة الوسطى بشريط قياس.',
'اشرح المسار كاملاً ثم اعرضه بنفسك ببطء.',
'محاولة تعريفية غير مسجلة لكل لاعب، ثم محاولتان مسجلتان براحة كاملة.',
'ابدأ التوقيت من وضع النوم على البطن كما في البروتوكول، وسجل الأفضل.',
'ثبّت اتجاه المسار (يمين/يسار) بين جلسات القياس.'],
example:'لاعب سريع جداً في 30 متراً لكنه متوسط في إلينوي: سرعته الخطية ممتازة لكنه يفقد زمناً في الكبح والالتفاف. هذا الفارق بالضبط ما يكشفه الاختبار، ويوجه التدريب نحو تغيير الاتجاه (تكنيك الكبح، انخفاض مركز الجاذبية) بدل مزيد من الجري المستقيم.',
mistakes:['تقريب المقاسات بالخطوات: تغيير بسيط في المضمار يغير الأزمنة كلها.',
'تسجيل محاولة اللاعب الأولى وهو لا يعرف المسار.',
'قلع المخاريط أثناء الجري وعدم إلغاء المحاولة: البروتوكول يعتبر إسقاط مخروط محاولة فاشلة.',
'مقارنة أزمنة بمسارات معكوسة الاتجاه كأنها مسار واحد.'],
terms:[['الرشاقة','القدرة على تغيير اتجاه أو سرعة الجسم بسرعة مع التحكم، وهي غير السرعة الخطية.'],['تغيير الاتجاه','كبح ثم إعادة تسارع في اتجاه جديد، وهو العنصر الأثقل زمناً في هذا الاختبار.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في شروط البروتوكول الموحد والمحاولة التعريفية؛ ومقاسات المضمار من الوصف القياسي الدولي المتعارف عليه للاختبار. راجع المصدر الرسمي للمضمار قبل الاعتماد على النتائج.'},

'test:t505':{t:'درس اختبار 505 لتغيير الاتجاه',e:'505 agility test',dgm:'t505',intro:'اختبار قصير ومكثف: يعزل لحظة واحدة حاسمة في كرة القدم، الكبح ثم الدوران 180 درجة ثم الانطلاق عكسياً. بسيط في شكله، عميق فيما يكشفه.',
secs:[
['ماذا يقيس؟','لا يقيس الرشاقة العامة بل قدرة ساق واحدة على الكبح وإعادة الدفع في دوران كامل: قوة الكبح اللامركزية، وثبات الجذع في الدوران، وانفجار الخطوة الأولى بعده. لهذا يكشف فروقاً بين القدمين لا تظهر في الاختبارات المستقيمة.'],
['البروتوكول','يجري اللاعب 10 أمتار لبناء السرعة، يتجاوز خط التوقيت الموضوع عند 15 متراً، يدور 180 درجة على الخط أو بعده، ويعود 5 أمتار عبر خط التوقيت نفسه. الزمن المسجل هو زمن الدخول والخروج من المقطع الأخير 5+5 أمتار. يجب أن تلمس القدم الدوارة الخط، وإلا ألغيت المحاولة.'],
['قس القدمين','كرر الاختبار بالدوران على القدم اليمنى ثم اليسرى وسجل كلتيهما. فرق كبير بين القدمين يستحق انتباهاً: قد يعكس ضعفاً في كبح ساق أو خوفاً من إصابة قديمة، وكلاهما مدخل لعمل تصحيحي قبل أن يتحول لمشكلة.']],
steps:['علّم خط البداية (0)، خط التوقيت (15 م)، وخط الدوران (نهاية الـ10 م اندفاع).',
'اشرح أن الزمن يقاس فقط على آخر 5+5 أمتار حول الدوران.',
'محاولة تعريفية بسرعة متوسطة، ثم محاولتان مسجلتان لكل قدم براحة كاملة.',
'تأكد من لمس القدم للخط في كل محاولة، وسجل نتيجة كل قدم على حدة في التطبيق.'],
example:'حراسة دفاعية: ظهير أيمن سجل مع قدمه اليمنى أزمنة طبيعية ومع اليسرى أبطأ بوضوح وتردد في الدوران عليها. بالسؤال: إصابة كاحل قديمة في الساق اليسرى لم يعالجها تأهيلياً. تحولت الخطة إلى تقوية كبح تدريجية للساق اليسرى قبل أي عمل سرعة، واختفي الفارق تقريباً بعد أسابيع.',
mistakes:['قياس زمن المسافة كاملة بدل مقطع الـ5+5 الأخير: يخلط السرعة بالدوران.',
'قبول محاولات لم تلمس فيها القدم الخط.',
'اختبار قدم واحدة فقط وفقدان معلومة الفارق بينهما.',
'محاولات متتالية براحة قصيرة: الدوران الأقصى يحتاج استعادة كاملة.'],
terms:[['الكبح اللامركزي','قدرة العضلة على امتصاص السرعة أثناء إطالتها تحت الحمل، وهي أساس الدوران الآمن والسريع.'],['الفارق بين الجانبين','نسبة اختلاف الأداء بين القدمين؛ استمرار فارق واضح مؤشر يستدعي عملاً تصحيحياً.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في ثبات البروتوكول وشروط القياس؛ وبروتوكول الاختبار من وصفه القياسي الدولي المتعارف عليه. راجع المصدر الرسمي قبل الاعتماد على النتائج.'},

'test:ttest':{t:'درس اختبار T للحركة متعددة الاتجاهات',e:'T-test',dgm:'ttest',intro:'الاختبار الوحيد في المكتبة الذي يجمع الاتجاهات الأربعة: أمامي وجانبي وخلفي. يكشف جودة الحركة الجانبية والرجوع للخلف، وهي حركات دفاعية أساسية لا تختبرها بقية الأدوات.',
secs:[
['ماذا يقيس؟','يقيس التحكم في الجسم عبر اتجاهات حركة مختلفة: عدواني أمامي، انزلاق جانبي بدون تقاطع قدمين، وعودة خلفية. المدافعون ولاعبو الارتكاز يعيشون في هذه الاتجاهات أكثر من المهاجمين، فالاختبار شديد الصلة بتقييمهم.'],
['البروتوكول','أربعة مخاريط على شكل حرف T: من A إلى B أمامياً (9.14 م)، ثم انزلاق جانبي من B إلى C (4.57 م) بلا تقاطع قدمين، ثم من C إلى D (9.14 م عبر B)، ثم العودة من D إلى B، ثم رجوع خلفياً من B إلى A. يلامس المخروط عند كل نقطة تحول، والوجه يبقى للأمام طوال المقطع الجانبي.'],
['قاعدة عدم التقاطع','تقاطع القدمين في الحركة الجانبية خطأ فني وخطر سقوط، والبروتوكول يلغي المحاولة عنده. علّم الانزلاق الجانبي الصحيح (دفع بالقدم البعيدة، قدم الاتجاه تستقبل) قبل يوم القياس.']],
steps:['ركّب المخاريط بالمقاسات الرسمية: عمود 9.14 م وعارضة 9.14 م (4.57 لكل جهة).',
'اشرح المسار واعرضه مشياً مع التأكيد على لمس المخاريط وعدم التقاطع.',
'محاولة تعريفية، ثم محاولتان مسجلتان براحة كاملة.',
'ألغِ أي محاولة فيها تقاطع قدمين أو مخروط لم يُلمس أو مخروط سقط.'],
example:'قلب دفاع سريع في الجري الأمامي لكنه بطيء في اختبار T مقارنة بزملائه، والفارق كله في المقطع الجانبي: كان يدور جسمه ويركض بدل الانزلاق. بعد تصحيح تكنيك الحركة الجانبية تحسن زمنه بوضوح، والأهم تحسن تمركزه الدفاعي في المباريات لأن الخطأ نفسه كان يكلفه خطوة في الرقابة.',
mistakes:['السماح بتقاطع القدمين في المقطع الجانبي.',
'قياس المقاسات تقديرياً بدل شريط القياس.',
'نسيان شرط لمس المخروط عند التحولات.',
'تعميم نتيجته على السرعة الأمامية: لكل اختبار ما يقيسه.'],
terms:[['الحركة الجانبية','التنقل يميناً أو يساراً بمواجهة أمامية ثابتة ودون تقاطع قدمين، وهي أساس الحركة الدفاعية.'],['الرجوع الخلفي','الجري للخلف مع رؤية الملعب، ومهارة يحتاجها المدافعون عند التغطية العكسية.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في شروط الاختبار الموضوعية؛ وبروتوكول الاختبار من وصفه القياسي الدولي المتعارف عليه. راجع المصدر الرسمي قبل الاعتماد على النتائج.'},

'test:yoyo':{t:'درس اختبار يويو للتعافي المتقطع',e:'Yo-Yo intermittent recovery test',dgm:'yoyo',intro:'أهم اختبارات التحمل الخاصة بكرة القدم: لا يقيس الجري المستمر بل القدرة على تكرار الجري المكثف مع تعافٍ قصير، وهذا بالضبط إيقاع المباراة. صممه البروفيسور ينس بانجسبو خصيصاً للألعاب المتقطعة.',
secs:[
['لماذا يويو وليس جرياً مستمراً؟','كرة القدم ليست ماراثون: اللاعب يجري بشدة ثم يمشي ثم يكرر مئات المرات. أظهرت دراسات بانجسبو أن أداء اختبار يويو يرتبط بكمية الجري عالي الشدة التي يستطيع اللاعب أداءها في المباراة، أكثر من اختبارات التحمل المستمر. لذلك عندما تريد رقماً يعكس (لياقة المباراة) فهذا هو الاختبار.'],
['البروتوكول','يجري اللاعب ذهاباً وإياباً 2×20 متراً بإيقاع صوتي يتسارع تدريجياً، وبين كل شوط وشوط تعافٍ نشط 10 ثوانٍ (مشي أو هرولة خلف خط بعيد 5 أمتار). تُسجل النتيجة كمسافة كلية تراكمية بالمتر حتى يعجز اللاعب عن اللحاق بالإيقاع مرتين. توجد مستويات مختلفة للاختبار؛ الأشهر للكبار IR1 وIR2، وللناشئين الصغار اختر المستوى الأخف.'],
['خصوصيته','لأنه يجمع شدة عالية وتعافياً قصيراً، فهو يختبر قدرة الجسم على إعادة شحن طاقته بين الجهود، وهي قدرة تتحسن بتدريب متقطع مشابه. وفي الوقت نفسه هو اختبار مجهد: لا تطبقه على صغار السن أو لاعبين بلا أساس لياقي، ولا في أيام متقاربة.'],
['كيف تقرأ النتيجة','سجل المسافة الكلية وقارن اللاعب بنفسه عبر الموسم. لا تستخدم جداول فرق محترفة المنشورة لأطفالك: عينة الجدول تحدد صلاحيته، ومعظم الجداول المنشورة للكبار المحترفين.']],
steps:['حمّل الملف الصوتي الرسمي للاختبار وجهز سماعة مسموعة للجميع.',
'علّم مسار الـ20 متراً ومساحة التعافي خلف خط الـ5 أمتار.',
'اشرح القاعدة: اللحاق بالصافرة عند كل خط، والتوقف بعد فشلتين متتاليتين.',
'طبق بمجموعات صغيرة مع مراقب عند كل خط، وسجل المستوى والمسافة الكلية.',
'أعده في نقاط الموسم الثابتة بنفس المستوى ونفس الظروف.'],
example:'في بداية الإعداد سجل الفريق مسافات متوسطة في يويو. أضاف المدرب وحدتين أسبوعيتين من التدريب المتقطع (جري مكثف قصير بتعافٍ قصير مشابه لإيقاع الاختبار). بعد 8 أسابيع تحسنت مسافات الفريق في الاختبار، وتوازى ذلك مع قدرة أوضح على الضغط في آخر المباريات، وهو ما صمم الاختبار أصلاً ليعكسه.',
mistakes:['استخدام تسجيل صوتي غير رسمي أو بسرعة مشكوك فيها.',
'تطبيقه على أطفال صغار أو لاعبين عائدين من إصابة.',
'السماح للاعبين بالغش في خطوط الدوران: يفقد الاختبار معناه.',
'مقارنة مسافات لاعبيك بجداول فرق محترفة أجنبية.'],
terms:[['التدريب المتقطع','تكرار جهود عالية الشدة بفواصل تعافٍ قصيرة، وهو نمط الجهد السائد في كرة القدم.'],['الشوط','رحلة الذهاب والإياب 2×20 متراً في الاختبار.'],['IR1 وIR2','مستويان من اختبار يويو؛ الثاني أشد إيقاعاً ويستهدف القدرة اللاهوائية أكثر.']],
src:'المرجع الأصلي: Bangsbo, Iaia & Krustrup (2008) The Yo-Yo Intermittent Recovery Test, Sports Medicine — قرأت الدراسة كاملة من نسخة PDF مفتوحة، ومنها علاقة الاختبار بالجري عالي الشدة في المباريات. مع ضوابط القياس من كتاب القياس والاختبار بكرة القدم (مكتبتك).'},

'test:beep':{t:'درس اختبار البيب (المكوك 20 م)',e:'Beep test (20 m shuttle)',dgm:'beep',intro:'الجد الأشهر لاختبارات المكوك: جري متدرج الإيقاع بين خطين حتى الإعياء. بسيط ورخيص ويختبر مجموعة كاملة معاً، لكنه يقيس التحمل المستمر المتدرج أكثر من إيقاع المباراة المتقطع.',
secs:[
['ماذا يقيس وكيف يختلف عن يويو؟','البيب يتدرج بلا فترات تعافٍ: الإيقاع يتسارع باستمرار حتى يسقط اللاعب. يقدّر القدرة الهوائية العامة، وهو أقدم وأرخص من يويو وأسهل تنظيماً لمجموعة كبيرة. الفرق الجوهري: يويو يحاكي إيقاع كرة القدم (جهد وتعافٍ) بينما البيب جهد متصل متصاعد. إن اخترت واحداً للاعبي كرة ففهم بانجسبو يرجح يويو لخصوصيته، والبيب يبقى أداة متابعة هوائية عملية.'],
['البروتوكول','خطان بمسافة 20 متراً. يجري اللاعب بينهما على صافرات تتباعد ثم تتقارب تدريجياً عبر المستويات. يجب وضع القدم على الخط أو خلفه قبل الصافرة؛ أول إخفاق تحذير، وثاني إخفاق متتالٍ إنهاء. تسجل النتيجة كمستوى ورقم الشوط.'],
['الأخطاء التنظيمية تفسده','ملف صوتي غير مضبوط السرعة، أو مسافة ليست 20 متراً بالضبط، أو تساهل في شرط اللحاق بالخط: كلها تجعل الأرقام غير قابلة للمقارنة بين مجموعتين أو بين موسمين.']],
steps:['حمّل الملف الصوتي الرسمي وتحقق من توقيته.',
'قس 20 متراً بدقة وعلّم الخطين بوضوح.',
'اشرح قاعدة التحذير ثم الإيقاف، ووزع مراقبين على الخطين.',
'سجل لكل لاعب: المستوى + الشوط (وليس المستوى فقط) لدقة المتابعة.',
'ثبّت نفس نسخة الاختبار عبر كل القياسات القادمة.'],
example:'أكاديمية تتابع 60 لاعباً مرتين في الموسم بالبيب لسهولته مع العدد الكبير، وتستخدم يويو مع الفرق الأولمبية فقط لأنه أخص لكنه أصعب تنظيماً. مزيج عملي: أداة مسح عام رخيصة، وأداة دقيقة لمن يحتاجها.',
mistakes:['تشغيل تسجيل من مصدر مجهول قد يكون مسرعاً أو مبطئاً.',
'احتساب من لم يلمس الخط لاصقاً بالصافرة.',
'مقارنة نتائج بنسخ مختلفة من الاختبار.',
'إجراؤه على أرضية زلقة أو في حر شديد بلا ترتيبات.'],
terms:[['القدرة الهوائية','قدرة الجسم على إنتاج الطاقة بالأكسجين لفترات طويلة، وهي هدف هذا الاختبار الرئيس.'],['المستوى والشوط','وحدتا تسجيل نتيجة البيب: المستوى يقيس مرحلة الإيقاع، والشوط عدد الرحلات داخله.']],
src:'ضوابط القياس من كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك)، والمقارنة مع يويو من دراسة Bangsbo وآخرين (2008) التي قرأتها كاملة. بروتوكول الاختبار من وصفه القياسي الدولي المتعارف عليه (Léger). لا معايير جاهزة قصداً.'},

'test:broad':{t:'درس اختبار القفز العريض من الثبات',e:'Standing broad jump',dgm:'broad',intro:'أبسط قياس للقوة الانفجارية الأفقية: لا أدوات سوى شريط قياس، ومع ذلك يخبرك كثيراً عن قدرة اللاعب على الدفع الانفجاري المستخدم في الانطلاق والالتحامات.',
secs:[
['ماذا يقيس؟','قدرة عضلات الرجلين على إنتاج قوة كبيرة في زمن قصير جداً مع تنسيق الذراعين والجذع: القوة الانفجارية. ترتبط بعملياً بالانطلاق والتسارع وأول خطوة، وهي صفة تتطور بالتدريب وتتأثر بطفرة النمو مؤقتاً.'],
['البروتوكول','يقف اللاعب خلف خط وقدماه متوازيتان، يهز ذراعيه ويثني ركبتيه ثم يقفز بأقصى ما يستطيع أمامياً ويهبط بقدمين معاً بثبات. تقاس المسافة من الخط إلى أقرب نقطة لمسها الجسم (غالباً الكعب). أفضل نتيجة من ثلاث محاولات. سقوط اليدين أو التراجع خطوة بعد الهبوط يلغي المحاولة أو يقاس عند نقطة اللمس الأقرب.'],
['ميزته للأكاديميات','لا يحتاج أي جهاز، ويصلح للمجموعات الكبيرة والمساحات الصغيرة، وهو آمن نسبياً للناشئين مقارنة باختبارات القوة القصوى بالأثقال الممنوعة صغاراً.']],
steps:['علّم خطاً على أرض ثابتة غير زلقة ومدّ شريط القياس أمامه.',
'اعرض الوضعية: ذراعان للخلف، إحماء كاحلين وركب، ثم قفزة واحدة كاملة.',
'ثلاث محاولات براحة قصيرة، وسجل الأفضل من الخط لأقرب كعب.',
'ثبّت نوع الأرضية والحذاء بين القياسات.'],
example:'بعد فترة تدريب قوة بوزن الجسم تحسنت قفزة أغلب اللاعبين، باستثناء لاعب في قمة طفرة نموه تراجعت قفزته قليلاً. المتابعة بالطول بينت أنه في أسرع مرحلة نمو؛ استمر العمل بهدوء وعادت أرقامه للصعود بعد استقرار النمو، فلم يعاقب اللاعب بفقدان ثقته على ظاهرة طبيعية.',
mistakes:['القياس إلى أطراف الأصابع بدل أقرب كعب.',
'السماح بخطوة زخم قبل القفز: يصبح قفزاً بالحركة لا من الثبات.',
'أرضية زلقة: خطر انزلاق ونتائج منخفضة مضللة معاً.',
'مقارنة طفل في طفرة نمو بسجلّه السابق دون مراعاة المرحلة.'],
terms:[['القوة الانفجارية','إنتاج أكبر قوة في أقصر زمن، وهي جوهر أحداث كرة القدم الحاسمة.'],['الدفع الثنائي','القفز بقدمين معاً من الثبات، وهو ما يميز هذا الاختبار عن قفزات الخطوة الواحدة.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في شروط التوحيد، وبحث Lloyd و Oliver (2012) الذي قرأته كاملاً في أثر النمو على تفسير نتائج القوة الانفجارية للناشئين. لا معايير جاهزة قصداً.'},

'test:vjump':{t:'درس اختبار القفز العمودي',e:'Vertical jump',dgm:'vjump',intro:'القياس الكلاسيكي للقوة الانفجارية الرأسية: مؤشر أساسي لحارس المرمى وللكرات الهوائية، ومن أكثر الاختبارات انتشاراً لأن أدواته حائط وطباشير.',
secs:[
['ماذا يقيس؟','قدرة الرجلين على الدفع الرأسي الأقصى: النتيجة هي الفرق بين أعلى نقطة يلمسها اللاعب قافزاً وأقصى نقطة يصلها واقفاً. تخدم الكرات الهوائية عند المهاجمين والمدافعين، ولحارس المرمى خصوصية إضافية لأن التعامل مع الكرات العالية يعتمد على الارتقاء الرأسي.'],
['البروتوكول (طريقة الحائط)','يقف اللاعب جانبياً للحائط ويسجل أعلى نقطة يصلها بذراعه الممدودة وهو واقف (الوصول الواقف). ثم يقفز عمودياً من الثبات بحركة ذراعين حرة ويلمس الحائط في أعلى نقطة. الفرق بين العلامتين هو النتيجة، وأفضل من ثلاث محاولات. توجد أجهزة أدق (حصيرة قفز، أدوات قياس الارتقاء) لكن مبدأ المقارنة الذاتية يبقى نفسه: ثبّت الطريقة.'],
['شائعات يجب تصحيحها','القفز العمودي لا يقاس بمدى ارتفاع الركبة أو الخصر، بل بعلامة اليد. والقفز بخطوة زخم اختبار مختلف عن القفز من الثبات؛ اختر واحداً وثبّته في سجلاتك.']],
steps:['اختر حائطاً مناسباً وعلّم نقطة الوصول الواقف لكل لاعب أولاً.',
'أحمِ الكاحلين والركب جيداً قبل القفز الأقصى.',
'ثلاث محاولات براحة قصيرة، وسجل الفرق بين العلامتين بالسنتيمتر.',
'ثبّت السماح بحركة الذراعين أو منعها عبر كل القياسات.'],
example:'مهاجم قصير القامة كان يخسر الكرات الهوائية رغم توقيت ارتقاء جيد. أظهر القفز العمودي أن دفعه الرأسي متوسط. عمل برنامج قوة انفجارية مناسب لعمره، وتحسنت قفزته عبر الموسم ومعها نسبة كسبه للثنائيات الهوائية، دون أي تغيير في طوله.',
mistakes:['نسيان قياس الوصول الواقف: بدونه لا توجد نتيجة.',
'تغيير قاعدة الذراعين بين قياس وآخر.',
'السماح بخطوات زخم في اختبار مدون على أنه من الثبات.',
'القفز على أرض صلبة بأحذية غير مناسبة مع تكرار عالٍ.'],
terms:[['الوصول الواقف','أعلى نقطة يلمسها اللاعب بذراع ممدودة وهو واقف، وهي خط الأساس للقياس.'],['الارتقاء','عملية القفز الرأسي نفسها في سياق كرة القدم، خصوصاً للكرات الهوائية.']],
src:'كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك) في ضوابط القياس، وبحث Lloyd و Oliver (2012) الذي قرأته كاملاً في تفسير نتائج القوة الانفجارية أثناء النمو. لا معايير جاهزة قصداً.'},

'test:pushup':{dgm:'pushup',t:'درس اختبار الضغط (تكرارات منضبطة)',e:'Push-ups test',intro:'يقيس قوة وتحمل الجزء العلوي بوزن الجسم بلا أي معدات. أهميته في كرة القدم غير مباشرة لكنها حقيقية: حماية الكرة بالجسم، الالتحامات، والتوازن في السقوط والنهوض.',
secs:[
['ماذا يقيس؟','قدرة عضلات الصدر والذراعين والجذع على تكرار جهد متوسط بشكل منضبط: خليط من القوة والتحمل العضلي المحلي. ليس اختباراً كروياً خالصاً، لكنه مؤشر عملي بسيط على تطور القوة العامة للجزء العلوي في برامج الناشئين بوزن الجسم.'],
['الانضباط قبل العدد','القيمة الحقيقية للاختبار في توحيد الشكل: جسم مستقيم من الرأس للكعبين، نزول حتى زاوية مرفق معلومة وثابتة، وإيقاف العد عند أول كسر للشكل (ارتخاء الحوض، نصف نزول، ارتداد). بلا هذا التوحيد تصبح الأرقام مقارنة بين أساليب لا بين لاعبين.'],
['حدوده مع الأطفال','لا يناسب الصغار قبل اكتمال أساس القوة والتكنيك، ولا يستخدم للمقارنة بين أعمار مختلفة لأن وزن الجسم نفسه جزء من الحمل. استخدمه لمتابعة اللاعب مع نفسه فقط، وتحت إشراف مباشر.']],
steps:['اشرح الشكل المعتمد: استقامة الجسم، عمق النزول، وقاعدة الإيقاف.',
'امنح دقيقة تجهيز ومحاولة تدريبية قصيرة.',
'عدّ بصوت مسموع التكرارات المنضبطة فقط، وأوقف عند أول كسر للشكل.',
'سجل العدد مع ملاحظة قاعدة الشكل المستخدمة.'],
example:'لاعب زادت تكراراته من 12 إلى 20 خلال موسم، لكن المراجعة بالفيديو أظهرت أن نصف الزيادة جاء من تقصير عمق النزول. بعد توحيد الشكل استقر العدد الحقيقي عند 16 منضبطة. الدرس: الرقم لا يساوي شيئاً إذا انزلق المعيار، وهذا سبب كتابة قاعدة الشكل مع كل نتيجة.',
mistakes:['عدّ تكرارات ناقصة العمق أو مكسورة الاستقامة.',
'مقارنة أطفال بأعمار مختلفة بالأرقام المجردة.',
'استخدامه تقييماً عقابياً جماعياً فيحرّف اللاعبون الشكل طلباً للعدد.',
'إغفال أن وزن الجسم المتزايد أثناء النمو يرفع الحمل نفسه.'],
terms:[['التحمل العضلي المحلي','قدرة مجموعة عضلية على تكرار انقباضات دون إعياء موضعي.'],['كسر الشكل','النقطة التي يفقد عندها التمرين صورته الصحيحة، وعندها يتوقف العد.']],
src:'إرشاد عام متعارف عليه لاختبارات وزن الجسم، مع ضوابط القياس والتوحيد من كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك). لا معايير جاهزة قصداً.'},

'test:plank':{dgm:'plank',t:'درس اختبار ثبات الجذع (بلانك)',e:'Plank hold',intro:'يقيس قدرة عضلات الجذع العميقة على تثبيت الجسم ضد الجاذبية زمنياً. الجذع الثابت هو منصة كل مهارة كروية: تسديدة متزنة، التحام ثابت، وتغيير اتجاه بلا اهتزاز.',
secs:[
['ماذا يقيس؟','تحمل عضلات الجذع الأمامية والعميقة في وضع ثابت: قدرة اللاعب على الحفاظ على خط مستقيم من الرأس للكعبين دون هبوط حوض أو تقوس ظهر. ليس اختباراً كروياً مباشراً، لكن ضعفه يظهر في الملعب كفقدان توازن عند أقل احتكاك.'],
['البروتوكول','يستند اللاعب على الساعدين وأطراف الأصابع، جسمه خط مستقيم، ويُحسب الزمن حتى أول انحراف واضح: هبوط الحوض، رفعه عالياً، أو انحناء الظهر. يُنبه اللاعب مرة واحدة للتصحيح، وإن عاد الانحراف يتوقف القياس.'],
['معنى الزمن','قيمته في المتابعة الذاتية عبر الموسم ضمن ملف القوة، وليس في مقارنات بين لاعبين بأوزان وأعمار مختلفة. والثبات الطويل جداً ليس هدفاً بحد ذاته: بعد مستوى مقبول، تقدم التدريب يكون بجعل الثبات أصعب (أطراف مرفوعة، حركة) لا بإطالة الزمن بلا نهاية.']],
steps:['اعرض الوضعية الصحيحة وحدد قاعدة الإيقاف قبل البدء.',
'ابدأ التوقيت عند استقرار الوضعية الصحيحة لا قبلها.',
'نبّه مرة واحدة عند الانحراف الأول، وأوقف عند تكراره.',
'سجل الزمن مع ملاحظة عن قاعدة الإيقاف المستخدمة.'],
example:'قلب دفاع قوي البنية يخسر التحامات أمام مهاجمين أضعف منه. اختبار البلانك أظهر ثباتاً ضعيفاً: القوة موجودة لكن منصة الجذع تهتز. بعد أسابيع من تدريب الثبات التدريجي تحسن زمنه، وتحسنت نسبة كسبه للالتحامات لأن قوته صار لها قاعدة.',
mistakes:['السماح بحوض هابط أو مرفوع واستمرار العد.',
'جعله منافسة صياح جماعية فيضحّي اللاعبون بالشكل.',
'مقارنة زمن طفل بلاعب كبير بلا مراعاة للوزن والعمر.',
'الاكتفاء بإطالة الزمن بدل تطوير صعوبة الثبات تدريجياً.'],
terms:[['الجذع','عضلات وسط الجسم العميقة والسطحية التي تثبت العمود الفقري والحوض أثناء الحركة.'],['الانقباض الثابت','عمل عضلي بلا حركة مفصلية، وهو نمط عمل الجذع في هذا الاختبار.']],
src:'إرشاد عام متعارف عليه لاختبارات الثبات، مع ضوابط القياس من كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك). لا معايير جاهزة قصداً.'},

'test:balance':{dgm:'balance',t:'درس اختبار التوازن على قدم واحدة',e:'Single-leg balance',intro:'أبسط اختبار في المكتبة وأكثرها دلالة خفية: الوقوف على قدم واحدة يكشف جودة التحكم العصبي العضلي في الكاحل والورك، ويرتبط ضعفه بأخطاء التمركز وزيادة مخاطر إصابات الكاحل.',
secs:[
['ماذا يقيس؟','قدرة الجهاز العصبي على تثبيت الجسم على قاعدة دعم ضيقة: عمل مستقبلات الكاحل العميقة وعضلات الورك معاً. كل لحظات كرة القدم تقريباً تمر بوضع قدم واحدة: الجري، التسديد، التمرير، الارتقاء.'],
['البروتوكول','يقف اللاعب على قدم واحدة وعيناه مفتوحتان وذراعاه بجانبه أو على حوضه (ثبّت الوضعية)، ويُحسب الزمن حتى تلمس القدم الحرة الأرض أو يفقد الوضعية. يسجل لكل قدم على حدة، وأفضل من محاولتين أو ثلاث. نسخة أصعب بعينين مغلقتين موجودة لكنها اختبار مختلف: لا تخلط النسختين في سجل واحد.'],
['الفارق بين القدمين','كما في اختبار 505، الفارق بين الساقين معلومة بحد ذاته: ساق أضعف توازناً بوضوح قد تحمل بقايا التواء قديم أو ضعف تحكم، وهي إشارة لعمل تصحيحي بسيط قبل أن تدفع ثمنها في ملعب.']],
steps:['ثبّت قواعد الوضعية: وضع الذراعين، قاعدة الإيقاف، عدد المحاولات.',
'قس كل قدم على حدة في نفس الجلسة.',
'سجل أفضل زمن لكل قدم في التطبيق.',
'أعد القياس بعد أي إصابة كاحل كجزء من متابعة العودة.'],
example:'لاعب عاد من التواء كاحل وبدا طبيعياً في الجري، لكن اختبار التوازن أظهر فرقاً واضحاً بين ساقيه. لم يعد للعب الكامل بناء على اختفاء الألم وحده: استمرت تمارين التوازن حتى تقاربت الساقان، فتجنب انتكاسة شائعة الحدوث عند العودة المبكرة.',
mistakes:['خلط نتائج العينين المفتوحتين بالمغلقتين في سجل واحد.',
'اختبار قدم واحدة وتفويت معلومة الفارق بينهما.',
'السماح بالتشبث بذراعين مفتوحتين في قياس مدون على أنه بذراعين مثبتتين.',
'اعتباره اختباراً ترفيهياً ثانوياً: دلالته التأهيلية أهم من زمنه.'],
terms:[['الحس العميق','إحساس الجسم بموضع مفاصله دون رؤية، وهو أساس التوازن وأول ما يتضرر بعد إصابات الكاحل.'],['قاعدة الدعم','المساحة التي يستند عليها الجسم؛ تضيقها (قدم واحدة) يرفع صعوبة التوازن.']],
src:'إرشاد عام متعارف عليه لاختبارات التوازن، مع ضوابط القياس من كتاب القياس والاختبار بكرة القدم (قرأته من مكتبتك). لا معايير جاهزة قصداً.'}

});
'use strict';
// Lesson batch 3
'use strict';
// Lesson batch 4
'use strict';
// Lesson batch 5
'use strict';
const KEY='fpt_pro_db_v1';
let DB=null, ME=null;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function emptyDB(){return{v:1,users:[],squads:[],players:[],evals:[],tests:[],matches:[],att:[],goals:[],reviews:[],customSkills:{tech:[],tac:[]},settings:{lang:'ar',theme:'dark',scale:10,academy:''},log:[]}}
function loadDB(){try{DB=JSON.parse(localStorage.getItem(KEY))||emptyDB()}catch(e){DB=emptyDB()}
 for(const k of Object.keys(emptyDB())) if(!(k in DB)) DB[k]=emptyDB()[k]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast(L('المساحة ممتلئة: احذف صوراً أو بيانات','Storage full: remove photos or data'),true)}}
const lang=()=>'ar';
const UNIT_AR={s:'ثانية',m:'متر',cm:'سم',lvl:'مستوى',reps:'تكرار'};
const un=u=>UNIT_AR[u]||u;
const IC={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10.5V19h11v-8.5"/>',
 user:'<circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.6-3.4 3.3-5.2 6.5-5.2s5.9 1.8 6.5 5.2"/>',
 users:'<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5c.5-3 2.7-4.6 5.5-4.6s5 1.6 5.5 4.6"/><path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.2 15.4c2 .5 3.2 1.9 3.5 4.1"/>',
 calendar:'<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"/>',
 scale:'<path d="M12 4v16M6 8h12"/><path d="M4 8l-2 5h4L4 8zM20 8l-2 5h4l-2-5z"/><path d="M8 20h8"/>',
 timer:'<circle cx="12" cy="13" r="7"/><path d="M12 13V9M9.5 3h5M12 6V3"/>',
 spark:'<path d="M12 3.5l1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7L12 3.5z"/><path d="M18 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/>',
 file:'<path d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5L14 3.5z"/><path d="M14 3.5v5h4.5"/><path d="M9 13h6M9 16.5h4"/>',
 book:'<path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2v-15z"/><path d="M4 18.5a2 2 0 0 1 2-2h13"/>',
 gear:'<path d="M10.4 3.6h3.2l.5 2.1 1.5.9 2-.8 1.6 2.8-1.4 1.5v1.8l1.4 1.5-1.6 2.8-2-.8-1.5.9-.5 2.1h-3.2l-.5-2.1-1.5-.9-2 .8-1.6-2.8 1.4-1.5v-1.8L5.2 8.6l1.6-2.8 2 .8 1.5-.9.1-2.1z"/><circle cx="12" cy="12" r="2.6"/>',
 ball:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2l4 2.9-1.5 4.6h-5L8 10.1l4-2.9z"/><path d="M12 3.5v3.7M4.4 9.5l3.6.6M19.6 9.5l-3.6.6M8 19.6l1.5-4.9M16 19.6l-1.5-4.9"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
 x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 download:'<path d="M12 4v10"/><path d="M8 10.5l4 4 4-4"/><path d="M5 19.5h14"/>',
 print:'<path d="M7 9V4.5h10V9"/><rect x="4" y="9" width="16" height="7" rx="2"/><path d="M7 14h10v5.5H7z"/>',
 image:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l4.5-4.2 3 2.7 2.5-2.3L19 17"/>',
 star:'<path d="M12 4.5l2.3 4.7 5.2.7-3.8 3.6.9 5.1-4.6-2.5-4.6 2.5.9-5.1L4.5 9.9l5.2-.7L12 4.5z"/>',
 pen:'<path d="M4.5 19.5l4-.9L19 8.1a2 2 0 0 0 0-2.8l-.3-.3a2 2 0 0 0-2.8 0L5.4 15.5l-.9 4z"/>',
 run:'<circle cx="14.5" cy="5" r="1.8"/><path d="M8 20l3-4 1.5-3-2-2.5 3-3 2.5 3 2.5 1"/><path d="M11 9l-3 1.5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 warn:'<path d="M12 4.5L3.5 19.5h17L12 4.5z"/><path d="M12 10v4.5M12 17.2v.1"/>',
 arrow:'<path d="M19 12H5"/><path d="M10 7l-5 5 5 5"/>'
};
const I=(n,cls)=>`<svg class="ico ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IC[n]||''}</svg>`;
 // التطبيق عربي بالكامل، لا توجد واجهة إنجليزية
const L=(ar,en)=>lang()==='ar'?ar:(en||ar);
const nm=a=>lang()==='ar'?a[1]:a[2]; // for catalog arrays [key,ar,en]
function toast(m,err){const t=document.createElement('div');t.className='toast'+(err?' err':'');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),3200)}
// ---------- auth ----------
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hashPw(pw,saltB64){const salt=saltB64?unb64(saltB64):crypto.getRandomValues(new Uint8Array(16));
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:120000,hash:'SHA-256'},k,256);
 return{salt:b64(salt),hash:b64(bits)}}
function pwOK(p){return p.length>=8&&/[A-Za-z\u0600-\u06FF]/.test(p)&&/\d/.test(p)}
async function createUser(name,username,pw,role){username=username.trim().toLowerCase();
 if(DB.users.some(u=>u.username===username)) throw new Error(L('اسم المستخدم مستخدم','Username already used'));
 const h=await hashPw(pw);DB.users.push({id:uid(),name:name.trim(),username,role,salt:h.salt,hash:h.hash,created:Date.now()});save()}
async function login(username,pw){const u=DB.users.find(x=>x.username===username.trim().toLowerCase());if(!u)return false;
 const att=JSON.parse(sessionStorage.getItem('att')||'{"n":0,"t":0}');
 if(att.n>=5&&Date.now()-att.t<60000) throw new Error(L('محاولات كثيرة. انتظر دقيقة','Too many attempts. Wait a minute'));
 const h=await hashPw(pw,u.salt);
 if(h.hash!==u.hash){sessionStorage.setItem('att',JSON.stringify({n:att.n+1,t:Date.now()}));return false}
 sessionStorage.removeItem('att');ME=u;sessionStorage.setItem('me',u.id);lastAct=Date.now();return true}
function logout(){ME=null;sessionStorage.removeItem('me');render()}
let lastAct=Date.now();
['click','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>lastAct=Date.now(),true));
setInterval(()=>{if(ME&&Date.now()-lastAct>10*60*1000){logout();toast(L('تم القفل التلقائي بعد عدم النشاط','Auto-locked after inactivity'))}},15000);
const isAdmin=()=>ME&&ME.role==='admin';
// access control: coaches only see squads assigned to them
function mySquads(){return isAdmin()?DB.squads:DB.squads.filter(s=>(s.coachIds||[]).includes(ME.id))}
function myPlayers(){const ids=new Set(mySquads().map(s=>s.id));return isAdmin()?DB.players:DB.players.filter(p=>ids.has(p.squadId))}
function canSee(pid){return myPlayers().some(p=>p.id===pid)}
const P=id=>DB.players.find(p=>p.id===id);
const SQ=id=>DB.squads.find(s=>s.id===id);
// ---------- helpers ----------
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function age(dob,at){if(!dob)return null;const d=new Date(dob),n=at?new Date(at):new Date();let a=n.getFullYear()-d.getFullYear();const m=n.getMonth()-d.getMonth();if(m<0||(m===0&&n.getDate()<d.getDate()))a--;return a}
const fmtD=d=>d?new Date(d).toLocaleDateString(lang()==='ar'?'ar-EG':'en-GB',{year:'numeric',month:'short',day:'numeric'}):'-';
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const avg=a=>{a=a.filter(x=>x!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null};
const pct=v=>v==null?'-':Math.round(v)+'%';
const demoTag=o=>o&&o.demo?`<span class="tag demo">${L('بيانات تجريبية','DEMO')}</span>`:'';
function allSkills(cat){const base=cat==='tech'?TECH:TAC;return base.concat((DB.customSkills[cat]||[]).map(c=>[c.key,c.ar,c.en||c.ar]))}
function skillName(k){for(const a of [...allSkills('tech'),...allSkills('tac')])if(a[0]===k)return nm(a);for(const p of POS)for(const c of p[3])if(c[0]===k)return nm(c);return k}
// normalized % of an eval entry
const norm=(v,scale)=>v==null?null:v/scale*100;
function evalScore(e){return avg(Object.values(e.scores||{}).map(v=>norm(v,e.scale)))}
let RANGE=null;const inR=d=>!RANGE||((!RANGE.from||d>=RANGE.from)&&(!RANGE.to||d<=RANGE.to));
const playerEvals=(pid,type)=>DB.evals.filter(e=>e.playerId===pid&&inR(e.date)&&(!type||e.type===type)).sort((a,b)=>a.date.localeCompare(b.date)||(a.created||0)-(b.created||0));
function latestSkillMap(pid,type){const m={};for(const e of playerEvals(pid,type))for(const[k,v]of Object.entries(e.scores))m[k]=norm(v,e.scale);return m}
function attendancePct(pid,from,to){let r=DB.att.filter(a=>a.playerId===pid&&inR(a.date)&&(!from||a.date>=from)&&(!to||a.date<=to));
 const counted=r.filter(a=>a.status!=='excused');if(!counted.length)return null;
 return counted.filter(a=>a.status==='present'||a.status==='late').length/counted.length*100}
function physicalProgress(pid){ // % change vs player's own first result, per test; NO norms
 const out=[];for(const t of TESTS){const rs=DB.tests.filter(x=>x.playerId===pid&&inR(x.date)&&x.testKey===t[0]).sort((a,b)=>a.date.localeCompare(b.date));
  if(rs.length<2)continue;const f=rs[0].value,l=rs[rs.length-1].value;if(!f)continue;let ch=(l-f)/Math.abs(f)*100;if(t[6])ch=-ch;out.push({t,first:rs[0],last:rs[rs.length-1],imp:ch})}return out}
function scoreLevel(p){return p==null?'':p>=80?'hi':p>=60?'mid':p>=40?'lo':'vlo'}
// ---------- charts (SVG, no libs) ----------
function radar(labels,series,size=300){const n=labels.length;if(n>14)size=Math.max(size,460);if(n<3)return`<p class="muted">${L('تحتاج 3 مهارات على الأقل','Need 3+ skills')}</p>`;
 const c=size/2,r=size/2-46;const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[c+Math.cos(a)*r*v/100,c+Math.sin(a)*r*v/100]};
 let g='';for(const lv of [25,50,75,100]){g+=`<polygon points="${labels.map((_,i)=>pt(i,lv).join(',')).join(' ')}" class="grid"/>`}
 labels.forEach((l,i)=>{const[x,y]=pt(i,100);g+=`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" class="grid"/>`;const[tx,ty]=pt(i,122);g+=`<text x="${tx}" y="${ty}" class="rl" text-anchor="middle" dominant-baseline="middle">${esc(l)}</text>`});
 series.forEach((s,k)=>{const pts=s.data.map((v,i)=>pt(i,v==null?0:v).join(',')).join(' ');g+=`<polygon points="${pts}" fill="${s.color}" fill-opacity=".22" stroke="${s.color}" stroke-width="2"/>`});
 return`<svg viewBox="0 0 ${size} ${size}" class="chart radar" style="max-width:${size>400?520:340}px">${g}</svg>${legend(series)}`}
function legend(series){return series.length>1||series[0].name?`<div class="legend">${series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name||'')}</span>`).join('')}</div>`:''}
const COLORS=['#38bdf8','#f59e0b','#f43f5e','#a78bfa','#fb923c','#f472b6'];
function line(series,opts={}){const W=420,H=200,pl=34,pr=10,pt=12,pb=28;
 const xs=[...new Set(series.flatMap(s=>s.pts.map(p=>p.x)))].sort();if(!xs.length)return`<p class="muted">${L('لا بيانات كافية','Not enough data')}</p>`;
 const all=series.flatMap(s=>s.pts.map(p=>p.y));let mn=opts.min!=null?opts.min:Math.min(...all),mx=opts.max!=null?opts.max:Math.max(...all);if(mn===mx){mn-=1;mx+=1}
 const X=x=>pl+(xs.length===1?(W-pl-pr)/2:xs.indexOf(x)/(xs.length-1)*(W-pl-pr)),Y=y=>pt+(1-(y-mn)/(mx-mn))*(H-pt-pb);
 let g='';for(let i=0;i<=4;i++){const v=mn+(mx-mn)*i/4,y=Y(v);g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" class="grid"/><text x="${pl-4}" y="${y}" class="al" text-anchor="end" dominant-baseline="middle">${(+v.toFixed(1))}</text>`}
 const step=Math.ceil(xs.length/5);xs.forEach((x,i)=>{if(i%step===0||i===xs.length-1)g+=`<text x="${X(x)}" y="${H-8}" class="al" text-anchor="middle">${x.slice(2,10)}</text>`});
 series.forEach(s=>{const pts=s.pts.slice().sort((a,b)=>a.x.localeCompare(b.x));g+=`<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${pts.map(p=>X(p.x)+','+Y(p.y)).join(' ')}"/>`+pts.map(p=>`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${s.color}"><title>${p.x}: ${+p.y.toFixed(1)}</title></circle>`).join('')});
 return`<svg viewBox="0 0 ${W} ${H}" class="chart line">${g}</svg>${legend(series)}`}
function bars(items,max=100,unit='%'){return`<div class="bars">${items.map(i=>`<div class="brow"><span class="bl">${esc(i.label)}</span><div class="bt"><div class="bf ${scoreLevel(i.v)}" style="width:${Math.max(2,Math.min(100,i.v/max*100))}%;${i.color?'background:'+i.color:''}"></div></div><b>${i.v==null?'-':Math.round(i.v*10)/10}${unit}</b></div>`).join('')}</div>`}
// ---------- files / download ----------
function downloadBlob(name,mime,data,isB64){
 if(window.Android&&Android.saveFile){const b=isB64?data:btoa(unescape(encodeURIComponent(data)));Android.saveFile(name,mime,b);return}
 const blob=isB64?new Blob([unb64(data)],{type:mime}):new Blob([data],{type:mime});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},1000)}
function resizeImg(file,max=240){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
'use strict';
let route=['dash'],ptab='overview',filters={q:'',squad:'',pos:''};
const A={}; // actions
function go(h){location.hash=h}
function modal(title,html,onSave,saveLbl){closeModal();const d=document.createElement('div');d.className='overlay';d.id='modal';
 d.innerHTML=`<div class="modal"><div class="mh"><h3>${title}</h3><button class="x" data-act="closeModal" aria-label="إغلاق">${I('x')}</button></div><form id="mf" novalidate><div class="mb">${html}</div>${onSave?`<div class="mf"><button class="btn" type="submit">${saveLbl||L('حفظ','Save')}</button><button type="button" class="btn ghost" data-act="closeModal">${L('إلغاء','Cancel')}</button></div>`:''}</form></div>`;
 document.body.appendChild(d);const f=$('#mf');f.onsubmit=async e=>{e.preventDefault();try{const r=await onSave(new FormData(f),f);if(r!==false)closeModal()}catch(er){toast(er.message||String(er),true)}}}
function closeModal(){const m=$('#modal');if(m)m.remove()}
A.closeModal=closeModal;
function confirmDlg(msg,fn){modal(L('تأكيد','Confirm'),`<p>${msg}</p>`,()=>{fn()},L('نعم، تأكيد','Yes, confirm'))}
const opt=(v,t,sel)=>`<option value="${esc(v)}"${String(sel)===String(v)?' selected':''}>${esc(t)}</option>`;
const field=(label,inner)=>`<label class="fld"><span>${label}</span>${inner}</label>`;
function pageHead(t,actions){return`<div class="ph"><h2>${t}</h2><div class="pa">${actions||''}</div></div>`}
function emptyState(msg,btn){return`<div class="empty"><div class="ei">${I('ball')}</div><p>${msg}</p>${btn||''}</div>`}
function demoCount(){return ['players','squads','evals','tests','matches','att','goals','reviews'].reduce((s,k)=>s+DB[k].filter(x=>x.demo).length,0)}
// ---------- Login / setup ----------
function viewAuth(){const first=DB.users.length===0;
 return`<div class="auth"><div class="card authc"><div class="logo">${I('ball')}</div><h1>منصة تتبع أداء اللاعبين</h1>
 <p class="muted">${first?L('أول تشغيل: أنشئ حساب المدير. البيانات تُحفظ على هذا الجهاز فقط.','First run: create the administrator account. Data stays on this device only.'):L('سجّل الدخول للمتابعة','Sign in to continue')}</p>
 <form id="af" novalidate>${first?field(L('الاسم الكامل','Full name'),'<input name="name" required>'):''}
 ${field(L('اسم المستخدم','Username'),'<input name="u" autocomplete="username" required>')}
 ${field(L('كلمة المرور','Password'),'<input name="p" type="password" autocomplete="current-password" required>')}
 ${first?`<p class="hint">${L('8 أحرف على الأقل مع حرف ورقم. لا يمكن استرجاعها إذا نُسيت، احتفظ بنسخة احتياطية.','At least 8 characters with a letter and a number. It cannot be recovered if forgotten; keep a backup.')}</p>`:''}
 <button class="btn wide" type="submit">${first?L('إنشاء الحساب','Create account'):L('دخول','Sign in')}</button></form>
 <div class="row c"></div></div></div>`}
function bindAuth(){const f=$('#af');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);const u=d.get('u'),p=d.get('p');
 try{if(DB.users.length===0){if(!u.trim()||!d.get('name').trim())throw new Error(L('أكمل الحقول','Fill all fields'));if(!pwOK(p))throw new Error(L('كلمة المرور ضعيفة','Weak password'));await createUser(d.get('name'),u,p,'admin');await login(u,p);render()}
 else{const ok=await login(u,p);if(!ok)throw new Error(L('بيانات الدخول غير صحيحة','Wrong username or password'));render()}}catch(er){toast(er.message,true)}}}
// ---------- Shell ----------
const NAV=[['dash','home','الرئيسية','Dashboard','الرئيسية'],['players','user','اللاعبون','Players','لاعبون'],['squads','users','الفرق','Squads','فرق'],['att','calendar','الحضور','Attendance','حضور'],['compare','scale','مقارنة','Compare','مقارنة'],['tests','timer','الاختبارات','Tests','اختبارات'],['assistant','spark','المساعد','Assistant','مساعد'],['reports','file','التقارير','Reports','تقارير'],['learn','book','التعليم','Learn','تعليم'],['settings','gear','الإعدادات','Settings','إعدادات']];
function shell(body){const r=route[0]==='player'?'players':route[0];
 return`<div class="app"><aside class="side"><div class="brand">${I('ball')} <b>تتبع الأداء</b></div>${NAV.map(n=>`<a href="#/${n[0]}" class="${r===n[0]?'on':''}"><span class="ni">${I(n[1])}</span><em class="lbl">${L(n[2],n[3])}</em><em class="lbl-s">${n[4]||n[2]}</em></a>`).join('')}</aside>
 <main class="main"><header class="top"><div class="tt">${esc(DB.settings.academy||L('منصة تتبع الأداء','Performance Tracker'))}</div>
 <div class="tr"><button class="ib" data-act="toggleTheme" title="المظهر">${I(DB.settings.theme==='dark'?'sun':'moon')}</button><button class="ib" data-act="doLogout" title="تسجيل الخروج">${I('lock')}</button></div></header>
 ${demoCount()?`<div class="banner">${L('تحتوي المنصة على بيانات تجريبية مُعلَّمة (ليست أداءً حقيقياً).','Demo data is present and labelled (not real performance).')} <button class="link" data-act="delDemo">${L('حذف البيانات التجريبية','Delete demo data')}</button></div>`:''}
 <div class="view">${body}</div></main></div>`}
A.toggleTheme=()=>{DB.settings.theme=DB.settings.theme==='dark'?'light':'dark';save();render()};
A.doLogout=logout;
A.delDemo=()=>confirmDlg(L('حذف كل البيانات التجريبية فقط؟ لن تتأثر بياناتك الحقيقية.','Delete demo data only? Your real data is not affected.'),()=>{for(const k of ['players','squads','evals','tests','matches','att','goals','reviews'])DB[k]=DB[k].filter(x=>!x.demo);save();render();toast(L('تم حذف البيانات التجريبية','Demo data deleted'))});
// ---------- Dashboard ----------
function playerScores(pid){const t=latestSkillMap(pid,'tech'),c=latestSkillMap(pid,'tac');return{tech:avg(Object.values(t)),tac:avg(Object.values(c)),att:attendancePct(pid)}}
function viewDash(){const ps=myPlayers();if(!DB.players.length&&!DB.squads.length)return pageHead(L('مرحباً','Welcome'))+`<div class="card">${emptyState(L('ابدأ بإنشاء فريق ثم أضف لاعبيك، أو حمّل بيانات تجريبية للتجربة (قابلة للحذف).','Start by creating a squad and adding players, or load labelled demo data to explore (deletable).'),`<div class="row c"><button class="btn" data-act="newSquad">${L('فريق جديد','New squad')}</button><button class="btn ghost" data-act="loadDemo">${L('تحميل بيانات تجريبية','Load demo data')}</button></div>`)}</div>`;
 const sc=ps.map(p=>({p,...playerScores(p.id)}));const a=k=>avg(sc.map(x=>x[k]));
 const recent=[...DB.evals.filter(e=>canSee(e.playerId)).map(e=>({d:e.date,t:L('تقييم','Evaluation')+' · '+(P(e.playerId)||{}).name,id:e.playerId})),...DB.matches.filter(e=>canSee(e.playerId)).map(e=>({d:e.date,t:L('مباراة','Match')+' · '+(P(e.playerId)||{}).name,id:e.playerId})),...DB.tests.filter(e=>canSee(e.playerId)).map(e=>({d:e.date,t:L('اختبار','Test')+' · '+(P(e.playerId)||{}).name,id:e.playerId}))].sort((x,y)=>y.d.localeCompare(x.d)).slice(0,8);
 const goalsOpen=DB.goals.filter(g=>canSee(g.playerId)&&g.status!=='done').length;
 return pageHead(L('لوحة الأكاديمية','Academy dashboard'),`<button class="btn" data-act="newPlayer">+ ${L('لاعب','Player')}</button>`)+
 `<div class="kpis">${kpi(L('اللاعبون','Players'),ps.length)}${kpi(L('الفرق','Squads'),mySquads().length)}${kpi(L('متوسط التقني','Avg technical'),pct(a('tech')))}${kpi(L('متوسط التكتيكي','Avg tactical'),pct(a('tac')))}${kpi(L('متوسط الحضور','Avg attendance'),pct(a('att')))}${kpi(L('أهداف مفتوحة','Open goals'),goalsOpen)}</div>
 <div class="grid2"><div class="card"><h3>${L('الفرق','Squads')}</h3>${mySquads().length?mySquads().map(s=>{const m=DB.players.filter(p=>p.squadId===s.id).map(p=>playerScores(p.id));return`<a class="lrow" href="#/squad/${s.id}"><b>${esc(s.name)} ${demoTag(s)}</b><span class="muted">${esc(s.ageCat||'')} · ${m.length} ${L('لاعب','players')} · ${L('تقني','Tech')} ${pct(avg(m.map(x=>x.tech)))}</span></a>`}).join(''):`<p class="muted">${L('لا فرق','No squads')}</p>`}</div>
 <div class="card"><h3>${L('آخر النشاط','Recent activity')}</h3>${recent.length?recent.map(r=>`<a class="lrow" href="#/player/${r.id}"><span>${esc(r.t)}</span><span class="muted">${fmtD(r.d)}</span></a>`).join(''):`<p class="muted">${L('لا نشاط بعد','No activity yet')}</p>`}</div></div>
 <p class="note">${L('الدرجات تعتمد على تقييمات المدربين المسجلة فقط. لا تُستخدم لتصنيف الأطفال كموهوبين أو لا.','Scores come only from recorded coach evaluations. They are not used to label children as talented or not.')}</p>`}
const kpi=(l,v)=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`;
// ---------- Players list ----------
function viewPlayers(){let ps=myPlayers();const q=filters.q.trim().toLowerCase();
 if(q)ps=ps.filter(p=>p.name.toLowerCase().includes(q));if(filters.squad)ps=ps.filter(p=>p.squadId===filters.squad);if(filters.pos)ps=ps.filter(p=>p.pos===filters.pos||p.pos2===filters.pos);
 return pageHead(L('اللاعبون','Players'),`<button class="btn" data-act="newPlayer">+ ${L('لاعب جديد','New player')}</button>`)+
 `<div class="filters"><input id="fq" placeholder="${L('بحث بالاسم...','Search by name...')}" value="${esc(filters.q)}"><select id="fs">${opt('',L('كل الفرق','All squads'),filters.squad)}${mySquads().map(s=>opt(s.id,s.name+(s.ageCat?' · '+s.ageCat:''),filters.squad)).join('')}</select><select id="fp">${opt('',L('كل المراكز','All positions'),filters.pos)}${POS.map(p=>opt(p[0],nm(p),filters.pos)).join('')}</select></div>`+
 (ps.length?`<div class="cards">${ps.map(playerCard).join('')}</div>`:`<div class="card">${emptyState(L('لا يوجد لاعبون مطابقون','No matching players'),`<button class="btn" data-act="newPlayer">${L('إضافة لاعب','Add player')}</button>`)}</div>`)}
function avatar(p,cls=''){return p.photo?`<img class="av ${cls}" src="${p.photo}" alt="">`:`<div class="av ${cls} ph">${esc((p.name||'?').trim().charAt(0))}</div>`}
function posName(k){const p=POS.find(x=>x[0]===k);return p?nm(p):'-'}
function playerCard(p){const s=playerScores(p.id),sq=SQ(p.squadId);return`<a class="pcard" href="#/player/${p.id}">${avatar(p)}<div class="pi"><b>${esc(p.name)}</b> ${demoTag(p)}<small>${esc(sq?sq.name:L('بدون فريق','No squad'))} · ${age(p.dob)??'-'} ${L('سنة','y')} · ${posName(p.pos)}</small>
 <div class="mini"><span class="chip ${scoreLevel(s.tech)}">${L('تقني','Tech')} ${pct(s.tech)}</span><span class="chip ${scoreLevel(s.tac)}">${L('تكتيك','Tac')} ${pct(s.tac)}</span><span class="chip">${L('حضور','Att')} ${pct(s.att)}</span></div></div></a>`}
// ---------- Player form ----------
function playerForm(p){p=p||{};const sq=mySquads();
 return`<div class="photo-row">${avatar(p,'big')}<label class="btn ghost sm">${L('صورة اللاعب','Photo')}<input type="file" accept="image/*" id="pphoto" hidden></label><input type="hidden" name="photo" value="${p.photo?'keep':''}"></div>
 <div class="g2">${field(L('الاسم الكامل *','Full name *'),`<input name="name" required maxlength="80" value="${esc(p.name)}">`)}
 ${field(L('تاريخ الميلاد *','Date of birth *'),`<input name="dob" type="date" required max="${today()}" value="${p.dob||''}">`)}
 ${field(L('الفريق *','Squad *'),`<select name="squadId" required>${opt('',L('اختر...','Select...'),p.squadId)}${sq.map(s=>opt(s.id,s.name,p.squadId)).join('')}</select>`)}
 ${field(L('الفئة العمرية','Age category'),`<input name="ageCat" maxlength="20" placeholder="تحت 12" value="${esc(p.ageCat)}">`)}
 ${field(L('المركز المفضل','Preferred position'),`<select name="pos">${POS.map(x=>opt(x[0],nm(x),p.pos||'cm')).join('')}</select>`)}
 ${field(L('المركز الثانوي','Secondary position'),`<select name="pos2">${opt('',L('لا يوجد','None'),p.pos2)}${POS.map(x=>opt(x[0],nm(x),p.pos2)).join('')}</select>`)}
 ${field(L('القدم المسيطرة','Dominant foot'),`<select name="foot">${opt('R',L('يمنى','Right'),p.foot)}${opt('L',L('يسرى','Left'),p.foot)}${opt('B',L('الاثنتان','Both'),p.foot)}</select>`)}
 ${field(L('تاريخ التسجيل','Registration date'),`<input name="reg" type="date" value="${p.reg||today()}">`)}
 ${field(L('الطول (سم)','Height (cm)'),`<input name="height" inputmode="decimal" value="${p.height||''}">`)}
 ${field(L('الوزن (كجم)','Weight (kg)'),`<input name="weight" inputmode="decimal" value="${p.weight||''}">`)}</div>
 ${field(L('ملاحظات المدرب','Coach observations'),`<textarea name="notes" rows="3" maxlength="1000">${esc(p.notes)}</textarea>`)}
 <label class="chk"><input type="checkbox" name="consent" ${p.consent?'checked':''}> ${L('تم أخذ موافقة ولي الأمر على حفظ بيانات اللاعب/صورته','Guardian consent obtained for storing the player\'s data/photo')}</label>`}
async function savePlayer(fd,old){const name=fd.get('name').trim(),dob=fd.get('dob');if(!name)throw new Error(L('الاسم مطلوب','Name required'));if(!dob||new Date(dob)>new Date())throw new Error(L('تاريخ ميلاد غير صحيح','Invalid date of birth'));
 if(!fd.get('squadId'))throw new Error(L('اختر الفريق','Choose a squad'));
 const h=fd.get('height')?num(fd.get('height')):null,w=fd.get('weight')?num(fd.get('weight')):null;
 if(fd.get('height')&&(h==null||h<50||h>230))throw new Error(L('الطول غير منطقي','Height out of range'));if(fd.get('weight')&&(w==null||w<10||w>200))throw new Error(L('الوزن غير منطقي','Weight out of range'));
 const f=$('#pphoto')&&$('#pphoto').files[0];let photo=old?old.photo:null;if(f)photo=await resizeImg(f);
 const o=Object.assign(old||{id:uid(),created:Date.now()},{name,dob,squadId:fd.get('squadId'),ageCat:fd.get('ageCat'),pos:fd.get('pos'),pos2:fd.get('pos2'),foot:fd.get('foot'),reg:fd.get('reg'),height:h,weight:w,notes:fd.get('notes'),consent:!!fd.get('consent'),photo});
 if(!old)DB.players.push(o);save();return o}
A.newPlayer=()=>{if(!mySquads().length){toast(L('أنشئ فريقاً أولاً','Create a squad first'),true);return go('#/squads')}
 modal(L('لاعب جديد','New player'),playerForm(),async fd=>{const o=await savePlayer(fd);go('#/player/'+o.id)});bindPhoto()};
function bindPhoto(){const i=$('#pphoto');if(i)i.onchange=async()=>{if(i.files[0]){const u=await resizeImg(i.files[0]);const b=$('.av.big');b.outerHTML=`<img class="av big" src="${u}">`}}}
A.editPlayer=el=>{const p=P(el.dataset.id);modal(L('تعديل اللاعب','Edit player'),playerForm(p),async fd=>{await savePlayer(fd,p);render()});bindPhoto()};
A.delPlayer=el=>{const p=P(el.dataset.id);confirmDlg(L(`حذف ${esc(p.name)} وكل سجلاته نهائياً؟ لا يمكن التراجع.`,`Permanently delete ${esc(p.name)} and all records? This cannot be undone.`),()=>{deletePlayerData(p.id);go('#/players')})};
function deletePlayerData(id){DB.players=DB.players.filter(p=>p.id!==id);for(const k of ['evals','tests','matches','att','goals','reviews'])DB[k]=DB[k].filter(x=>x.playerId!==id);DB.log.push({t:Date.now(),a:'delete-player',u:ME&&ME.username});save()}
// ---------- Squads ----------
function viewSquads(){return pageHead(L('الفرق','Squads'),isAdmin()?`<button class="btn" data-act="newSquad">+ ${L('فريق','Squad')}</button>`:'')+
 (mySquads().length?`<div class="cards">${mySquads().map(s=>{const ps=DB.players.filter(p=>p.squadId===s.id).map(p=>playerScores(p.id));const cs=(s.coachIds||[]).map(id=>(DB.users.find(u=>u.id===id)||{}).name).filter(Boolean);
 return`<div class="card"><h3><a href="#/squad/${s.id}">${esc(s.name)}</a> ${demoTag(s)}</h3><p class="muted">${esc(s.ageCat||'')} · ${ps.length} ${L('لاعب','players')}</p><p>${L('المدربون','Coaches')}: ${cs.length?esc(cs.join('، ')):'-'}</p><p>${L('تقني','Tech')} ${pct(avg(ps.map(x=>x.tech)))} · ${L('تكتيك','Tac')} ${pct(avg(ps.map(x=>x.tac)))} · ${L('حضور','Att')} ${pct(avg(ps.map(x=>x.att)))}</p>
 <div class="row"><a class="btn sm" href="#/squad/${s.id}">${L('فتح','Open')}</a>${isAdmin()?`<button class="btn ghost sm" data-act="editSquad" data-id="${s.id}">${L('تعديل','Edit')}</button><button class="btn danger sm" data-act="delSquad" data-id="${s.id}">${L('حذف','Delete')}</button>`:''}</div></div>`}).join('')}</div>`:`<div class="card">${emptyState(L('لا توجد فرق بعد','No squads yet'),isAdmin()?`<button class="btn" data-act="newSquad">${L('إنشاء فريق','Create squad')}</button>`:L('اطلب من المدير تعيينك على فريق','Ask the administrator to assign you a squad'))}</div>`)}
function squadForm(s){s=s||{};const coaches=DB.users;return field(L('اسم الفريق *','Squad name *'),`<input name="name" required maxlength="50" value="${esc(s.name)}">`)+field(L('الفئة العمرية','Age category'),`<input name="ageCat" placeholder="تحت 10" maxlength="20" value="${esc(s.ageCat)}">`)+`<p class="lbl">${L('المدربون المعيّنون','Assigned coaches')}</p>${coaches.map(u=>`<label class="chk"><input type="checkbox" name="coach" value="${u.id}" ${(s.coachIds||[]).includes(u.id)?'checked':''}> ${esc(u.name)} <small class="muted">(${u.role==='admin'?L('مدير','admin'):L('مدرب','coach')})</small></label>`).join('')}`}
A.newSquad=()=>modal(L('فريق جديد','New squad'),squadForm(),fd=>{const n=fd.get('name').trim();if(!n)throw new Error(L('اسم الفريق مطلوب','Name required'));DB.squads.push({id:uid(),name:n,ageCat:fd.get('ageCat'),coachIds:fd.getAll('coach')});save();render()});
A.editSquad=el=>{const s=SQ(el.dataset.id);modal(L('تعديل الفريق','Edit squad'),squadForm(s),fd=>{const n=fd.get('name').trim();if(!n)throw new Error(L('اسم الفريق مطلوب','Name required'));Object.assign(s,{name:n,ageCat:fd.get('ageCat'),coachIds:fd.getAll('coach')});save();render()})};
A.delSquad=el=>{const s=SQ(el.dataset.id);const n=DB.players.filter(p=>p.squadId===s.id).length;if(n){toast(L('انقل لاعبي الفريق أو احذفهم أولاً','Move or delete the squad\'s players first'),true);return}confirmDlg(L('حذف الفريق؟','Delete squad?'),()=>{DB.squads=DB.squads.filter(x=>x.id!==s.id);save();render()})};
function viewSquad(id){const s=SQ(id);if(!s||!mySquads().includes(s))return emptyState(L('غير متاح','Not available'));const ps=DB.players.filter(p=>p.squadId===id);
 const rows=ps.map(p=>({p,...playerScores(p.id)}));
 return pageHead(esc(s.name)+' '+demoTag(s),`<button class="btn" data-act="newPlayer">+ ${L('لاعب','Player')}</button><a class="btn ghost" href="#/reports/squad/${id}">${L('تقرير الفريق','Squad report')}</a>`)+
 `<div class="kpis">${kpi(L('اللاعبون','Players'),ps.length)}${kpi(L('متوسط التقني','Avg technical'),pct(avg(rows.map(r=>r.tech))))}${kpi(L('متوسط التكتيكي','Avg tactical'),pct(avg(rows.map(r=>r.tac))))}${kpi(L('متوسط الحضور','Avg attendance'),pct(avg(rows.map(r=>r.att))))}</div>
 <div class="card"><div class="tbl"><table><thead><tr><th>${L('اللاعب','Player')}</th><th>${L('المركز','Pos')}</th><th>${L('العمر','Age')}</th><th>${L('تقني','Tech')}</th><th>${L('تكتيك','Tac')}</th><th>${L('حضور','Att')}</th></tr></thead><tbody>${rows.map(r=>`<tr onclick="go('#/player/${r.p.id}')"><td>${esc(r.p.name)} ${demoTag(r.p)}</td><td>${posName(r.p.pos)}</td><td>${age(r.p.dob)??'-'}</td><td>${pct(r.tech)}</td><td>${pct(r.tac)}</td><td>${pct(r.att)}</td></tr>`).join('')||`<tr><td colspan="6" class="muted">${L('لا لاعبين','No players')}</td></tr>`}</tbody></table></div></div>`}
'use strict';
const TABS=[['overview','نظرة عامة','Overview'],['tech','التقييم الفني','Technical'],['tac','التقييم التكتيكي','Tactical'],['pos','حسب المركز','By position'],['phys','البدني','Physical'],['match','المباريات','Matches'],['att','الحضور','Attendance'],['plan','خطة التطوير','Development']];
function viewPlayer(id){const p=P(id);if(!p||!canSee(id))return emptyState(L('اللاعب غير متاح','Player not available'));
 const sq=SQ(p.squadId);
 const head=`<div class="card phead">${avatar(p,'big')}<div class="pi2"><h2>${esc(p.name)} ${demoTag(p)}</h2><p class="muted">${esc(sq?sq.name:'')} ${p.ageCat?'· '+esc(p.ageCat):''} · ${age(p.dob)??'-'} ${L('سنة','y')} · ${posName(p.pos)}${p.pos2?' / '+posName(p.pos2):''} · ${L('القدم','Foot')}: ${{R:L('يمنى','R'),L:L('يسرى','L'),B:L('الاثنتان','Both')}[p.foot]||'-'}</p><p class="muted">${p.height?p.height+' '+L('سم','cm'):''} ${p.weight?'· '+p.weight+' '+L('كجم','kg'):''} · ${L('التسجيل','Registered')}: ${fmtD(p.reg)}</p></div>
 <div class="row"><button class="btn ghost sm" data-act="editPlayer" data-id="${id}">${L('تعديل','Edit')}</button><a class="btn ghost sm" href="#/reports/player/${id}">${L('تقرير','Report')}</a><a class="btn ghost sm" href="#/assistant/${id}">${I('spark')}</a><button class="btn danger sm" data-act="delPlayer" data-id="${id}">${L('حذف','Delete')}</button></div></div>`;
 const tabs=`<div class="tabs">${TABS.map(t=>`<button class="${ptab===t[0]?'on':''}" data-act="setTab" data-t="${t[0]}">${L(t[1],t[2])}</button>`).join('')}</div>`;
 return head+tabs+({overview:tabOverview,tech:p=>tabEval(p,'tech'),tac:p=>tabEval(p,'tac'),pos:tabPos,phys:tabPhys,match:tabMatch,att:tabAtt,plan:tabPlan}[ptab])(p)}
A.setTab=el=>{ptab=el.dataset.t;render()};
function strongWeak(pid){const m=Object.assign({},latestSkillMap(pid,'tech'),latestSkillMap(pid,'tac'));const a=Object.entries(m).filter(e=>e[1]!=null).sort((x,y)=>y[1]-x[1]);return{strong:a.slice(0,3),weak:a.slice(-3).reverse(),n:a.length}}
function overallSeries(pid,type){return playerEvals(pid,type).map(e=>({x:e.date,y:evalScore(e)})).filter(p=>p.y!=null)}
function tabOverview(p){const s=playerScores(p.id),sw=strongWeak(p.id);const te=playerEvals(p.id,'tech'),ta=playerEvals(p.id,'tac');
 const techLabels=allSkills('tech'),tm=latestSkillMap(p.id,'tech');
 const prevEval=te.length>1?te[te.length-2]:null;
 const dv=(()=>{const ser=overallSeries(p.id,'tech');return ser.length>1?ser[ser.length-1].y-ser[ser.length-2].y:null})();
 const phys=physicalProgress(p.id);const latestT=TESTS.map(t=>{const r=DB.tests.filter(x=>x.playerId===p.id&&x.testKey===t[0]).sort((a,b)=>a.date.localeCompare(b.date));return r.length?{t,r:r[r.length-1]}:null}).filter(Boolean);
 const goals=DB.goals.filter(g=>g.playerId===p.id&&g.status!=='done');
 const periodSel=te.length>1?`<div class="row"><select id="pa">${te.map((e,i)=>opt(e.id,fmtD(e.date),te[0].id)).join('')}</select><span>${I('arrow')}</span><select id="pb">${te.map(e=>opt(e.id,fmtD(e.date),te[te.length-1].id)).join('')}</select></div>`:'';
 return`<div class="kpis">${kpi(L('التقني','Technical'),`<span class="${scoreLevel(s.tech)}t">${pct(s.tech)}</span>`)}${kpi(L('التكتيكي','Tactical'),`<span class="${scoreLevel(s.tac)}t">${pct(s.tac)}</span>`)}${kpi(L('البدني (تقدم ذاتي)','Physical (self-progress)'),phys.length?(()=>{const v=avg(phys.map(x=>x.imp));return(v>=0?'+':'')+Math.round(v)+'%'})():'-')}${kpi(L('الحضور','Attendance'),pct(s.att))}${kpi(L('آخر تطور تقني','Recent technical change'),dv==null?'-':(dv>=0?'+':'')+dv.toFixed(1)+L(' نقطة%',' pts%'))}</div>
 <p class="note">${L('درجة البدني هنا هي تغير اللاعب عن أول نتيجة له (بدون معايير عمرية). لا نعتمد على مقارنة بجداول عامة.','Physical here is change from the player\'s own first result (no age norms). We do not compare against generic tables.')}</p>
 <div class="grid2"><div class="card"><h3>${L('ملف المهارات الفنية','Technical profile')} <button class="info" data-act="explain" data-k="radar">؟</button></h3>${te.length?`<div id="radarHold">${radar(techLabels.map(nm),[{name:L('الأحدث','Latest'),color:COLORS[0],data:techLabels.map(s=>tm[s[0]]??null)}].concat(prevEval?[{name:L('السابق','Previous'),color:COLORS[2],data:techLabels.map(s=>{const v=prevEval.scores[s[0]];return v==null?null:norm(v,prevEval.scale)})}]:[]))}</div>`:`<p class="muted">${L('لا تقييمات فنية بعد','No technical evaluations yet')}</p>`}</div>
 <div class="card"><h3>${L('مقارنة فترتين','Compare two periods')}</h3>${periodSel||`<p class="muted">${L('تحتاج تقييمين فنيين على الأقل','Need 2+ technical evaluations')}</p>`}<div id="periodCmp">${te.length>1?periodCmpHtml(te[0],te[te.length-1]):''}</div></div></div>
 <div class="grid2"><div class="card"><h3>${L('التطور عبر الزمن','Progression over time')} <button class="info" data-act="explain" data-k="line">؟</button></h3>${line([{name:L('تقني','Technical'),color:COLORS[0],pts:overallSeries(p.id,'tech')},{name:L('تكتيكي','Tactical'),color:COLORS[1],pts:overallSeries(p.id,'tac')}].filter(s=>s.pts.length),{min:0,max:100})}</div>
 <div class="card"><h3>${L('نقاط القوة والضعف','Strengths & weaknesses')}</h3>${sw.n>=2?`<p class="lbl g">${L('الأقوى حالياً','Strongest now')}</p>${bars(sw.strong.map(e=>({label:skillName(e[0]),v:e[1]})))}<p class="lbl r">${L('الأحوج للتطوير','Needs development')}</p>${bars(sw.weak.map(e=>({label:skillName(e[0]),v:e[1]})))}<p class="note">${L('بناءً على آخر تقييم لكل مهارة. لا تعني حكماً نهائياً على اللاعب.','Based on the latest score of each skill. Not a final judgement of the player.')}</p>`:`<p class="muted">${L('سجّل تقييمات لعرضها','Record evaluations to see this')}</p>`}</div></div>
 <div class="grid2"><div class="card"><h3>${L('آخر نتائج الاختبارات','Latest test results')}</h3>${latestT.length?latestT.map(x=>`<div class="lrow"><span>${esc(nm([0,x.t[3],x.t[4]]))}</span><b>${x.r.value} ${un(x.t[5])}</b><small class="muted">${fmtD(x.r.date)}</small></div>`).join(''):`<p class="muted">${L('لا اختبارات','No tests')}</p>`}</div>
 <div class="card"><h3>${L('أولويات التطوير','Development priorities')}</h3>${goals.length?goals.slice(0,5).map(g=>`<div class="lrow"><span>${esc(g.title)}</span><small class="muted">${g.target?fmtD(g.target):''}</small></div>`).join(''):`<p class="muted">${L('لا أهداف مفتوحة. جرّب المساعد لاقتراح أولويات.','No open goals. Try the assistant to suggest priorities.')}</p>`}</div></div>
 <div class="row"><button class="btn ghost" data-act="playerCard" data-id="${p.id}">${I('image')} ${L('حفظ بطاقة اللاعب كصورة','Save player card as image')}</button></div>
 ${p.notes?`<div class="card"><h3>${L('ملاحظات المدرب','Coach observations')}</h3><p>${esc(p.notes)}</p></div>`:''}`}
function periodCmpHtml(a,b){const labels=allSkills('tech').filter(s=>a.scores[s[0]]!=null||b.scores[s[0]]!=null);if(labels.length<3)return`<p class="muted">${L('مهارات مشتركة قليلة','Too few skills')}</p>`;
 const d=labels.map(s=>({k:s[0],a:a.scores[s[0]]!=null?norm(a.scores[s[0]],a.scale):null,b:b.scores[s[0]]!=null?norm(b.scores[s[0]],b.scale):null}));
 return radar(labels.map(nm),[{name:fmtD(a.date),color:COLORS[2],data:d.map(x=>x.a)},{name:fmtD(b.date),color:COLORS[0],data:d.map(x=>x.b)}],260)+`<p class="note">${L('المتوسط','Average')}: ${pct(evalScore(a))} → ${pct(evalScore(b))}</p>`}
const EXPL={radar:['الرادار يوضح درجة كل مهارة كنسبة من 100. كلما اقترب الشكل من الحافة كانت المهارة أقوى. قارن شكل اللاعب بنفسه عبر الزمن.','The radar shows each skill as a % of 100. The closer to the edge, the stronger. Compare the player\'s shape with themselves over time.'],line:['الخط يعرض متوسط التقييم في كل تاريخ. ابحث عن الاتجاه العام لا عن نقطة واحدة؛ نقطة واحدة قد تتأثر بالظروف.','The line shows the average score at each date. Look at the overall direction, not a single point; one point can be affected by circumstances.']};
A.explain=el=>{const e=EXPL[el.dataset.k];modal(L('ماذا يعني هذا الرسم؟','What does this chart mean?'),`<p>${L(e[0],e[1])}</p>`)};
// ---------- Evaluation tabs ----------
function scaleSel(cur){const opts=[3,5,10,20,100];if(!opts.includes(+cur))opts.push(+cur);return`<select name="scale">${opts.sort((a,b)=>a-b).map(v=>opt(v,'1–'+v,cur)).join('')}</select>`}
function tabEval(p,type){const evs=playerEvals(p.id,type).slice().reverse();const skills=allSkills(type);
 const hist=playerEvals(p.id,type);const first=hist[0],last=hist[hist.length-1];
 const rows=skills.map(s=>{const f=first&&first.scores[s[0]]!=null?norm(first.scores[s[0]],first.scale):null;const l=latestSkillMap(p.id,type)[s[0]]??null;const d=f!=null&&l!=null&&hist.length>1?l-f:null;return`<tr><td>${esc(nm(s))}</td><td>${pct(f)}</td><td><b class="${scoreLevel(l)}t">${pct(l)}</b></td><td class="${d>0?'up':d<0?'dn':''}">${d==null?'-':(d>0?'▲ +':d<0?'▼ ':'= ')+Math.round(d)}</td></tr>`}).join('');
 return`<div class="row sp"><h3>${type==='tech'?L('التقييم الفني','Technical evaluation'):L('التقييم التكتيكي','Tactical evaluation')}</h3><button class="btn" data-act="newEval" data-id="${p.id}" data-type="${type}">+ ${L('تقييم جديد','New evaluation')}</button></div>
 ${hist.length?`<div class="grid2"><div class="card"><h3>${L('التطور التاريخي لكل مهارة','Skill history')}</h3><div class="tbl"><table><thead><tr><th>${L('المهارة','Skill')}</th><th>${L('الأول','First')}</th><th>${L('الأحدث','Latest')}</th><th>${L('التغير','Change')}</th></tr></thead><tbody>${rows}</tbody></table></div></div>
 <div class="card"><h3>${L('الرسم','Chart')}</h3>${radar(skills.map(nm),[{name:L('الأحدث','Latest'),color:COLORS[0],data:skills.map(s=>latestSkillMap(p.id,type)[s[0]]??null)}])}</div></div>
 <div class="card"><h3>${L('سجل التقييمات','Evaluation log')}</h3>${evs.map(e=>`<div class="log"><div class="row sp"><b>${fmtD(e.date)} ${demoTag(e)}</b><span>${pct(evalScore(e))} <small class="muted">(${L('مقياس','scale')} ${e.scale})</small> <button class="link dng" data-act="delItem" data-k="evals" data-id="${e.id}">${L('حذف','Delete')}</button></span></div>${e.comment?`<p>${esc(e.comment)}</p>`:''}${e.strengths?`<p class="g">＋ ${esc(e.strengths)}</p>`:''}${e.improve?`<p class="r">△ ${esc(e.improve)}</p>`:''}</div>`).join('')}</div>`:`<div class="card">${emptyState(L('لا تقييمات بعد','No evaluations yet'))}</div>`}
 ${type==='tac'?obsSection(p):''}`}
function obsSection(p){const os=DB.reviews.filter(r=>r.playerId===p.id&&(r.kind==='obs-training'||r.kind==='obs-match')).sort((a,b)=>b.date.localeCompare(a.date));
 return`<div class="card"><div class="row sp"><h3>${L('ملاحظات التدريب والمباريات','Training & match observations')}</h3><button class="btn ghost sm" data-act="newObs" data-id="${p.id}">+ ${L('ملاحظة','Observation')}</button></div>${os.length?os.map(r=>`<div class="log"><b>${fmtD(r.date)}</b> <span class="chip">${r.kind==='obs-match'?L('مباراة','Match'):L('تدريب','Training')}</span> ${demoTag(r)}<button class="link dng" data-act="delItem" data-k="reviews" data-id="${r.id}">${L('حذف','Delete')}</button><p>${esc(r.text)}</p></div>`).join(''):`<p class="muted">${L('لا ملاحظات','No observations')}</p>`}</div>`}
A.newObs=el=>modal(L('ملاحظة','Observation'),field(L('التاريخ','Date'),`<input type="date" name="date" value="${today()}" max="${today()}" required>`)+field(L('النوع','Type'),`<select name="kind">${opt('obs-training',L('تدريب','Training'))}${opt('obs-match',L('مباراة','Match'))}</select>`)+field(L('الملاحظة','Observation'),`<textarea name="text" rows="4" maxlength="1000" required></textarea>`),fd=>{if(!fd.get('text').trim())throw new Error(L('اكتب الملاحظة','Write the observation'));DB.reviews.push({id:uid(),playerId:el.dataset.id,kind:fd.get('kind'),date:fd.get('date'),text:fd.get('text').trim()});save();render()});
function evalForm(p,type,posKey){const skills=type==='pos'?POS.find(x=>x[0]===posKey)[3]:allSkills(type);
 return`<div class="g2">${field(L('التاريخ','Date'),`<input type="date" name="date" value="${today()}" max="${today()}" required>`)}${field(L('مقياس التقييم (قابل للتخصيص)','Rating scale (customizable)'),scaleSel(DB.settings.scale))}</div>
 <p class="hint">${L('اترك المهارة فارغة إن لم تُقيَّم. لا تُحتسب كصفر.','Leave a skill blank if not assessed. It is not counted as zero.')}</p><div class="skillgrid">${skills.map(s=>`<label class="sk"><span>${esc(nm(s))}</span><input type="number" step="0.5" min="0" name="s_${s[0]}" inputmode="decimal"></label>`).join('')}</div>
 ${field(L('تعليق المدرب','Coach comments'),'<textarea name="comment" rows="2" maxlength="800"></textarea>')}${field(L('نقاط القوة','Strengths'),'<input name="strengths" maxlength="300">')}${field(L('مجالات التحسين','Areas for improvement'),'<input name="improve" maxlength="300">')}`}
function saveEval(fd,pid,type,posKey,keys){const scale=num(fd.get('scale'));const scores={};for(const k of keys){const raw=fd.get('s_'+k);if(raw===''||raw==null)continue;const v=num(raw);if(v==null||v<0||v>scale)throw new Error(L(`قيمة غير صحيحة في ${skillName(k)} (0–${scale})`,`Invalid value for ${skillName(k)} (0–${scale})`));scores[k]=v}
 if(!Object.keys(scores).length)throw new Error(L('أدخل تقييم مهارة واحدة على الأقل','Enter at least one skill score'));if(!fd.get('date'))throw new Error(L('التاريخ مطلوب','Date required'));
 DB.evals.push({id:uid(),playerId:pid,type,posKey:posKey||null,date:fd.get('date'),scale,scores,comment:fd.get('comment'),strengths:fd.get('strengths'),improve:fd.get('improve'),created:Date.now(),by:ME.id});save();render()}
A.newEval=el=>{const p=P(el.dataset.id),type=el.dataset.type;modal((type==='tech'?L('تقييم فني','Technical evaluation'):L('تقييم تكتيكي','Tactical evaluation'))+' · '+esc(p.name),evalForm(p,type),fd=>saveEval(fd,p.id,type,null,allSkills(type).map(s=>s[0])))};
A.delItem=el=>confirmDlg(L('حذف هذا السجل؟','Delete this record?'),()=>{DB[el.dataset.k]=DB[el.dataset.k].filter(x=>x.id!==el.dataset.id);save();render()});
// position tab
function tabPos(p){const evs=DB.evals.filter(e=>e.playerId===p.id&&e.type==='pos').sort((a,b)=>b.date.localeCompare(a.date));
 const mine=[p.pos,p.pos2].filter(Boolean);
 return`<div class="row sp"><h3>${L('التقييم حسب المركز','Position-specific evaluation')}</h3><div class="row"><select id="posSel">${POS.map(x=>opt(x[0],nm(x)+(mine.includes(x[0])?' (مسجل)':''),p.pos)).join('')}</select><button class="btn" data-act="newPosEval" data-id="${p.id}">+ ${L('تقييم','Evaluate')}</button></div></div>
 <p class="note">${L('يمكن تقييم اللاعب في أكثر من مركز. كلمة (مسجل) تعني مركز اللاعب المسجل.','A player can be evaluated in several positions. (registered) marks the registered position of the player.')}</p>
 ${POS.map(x=>{const es=evs.filter(e=>e.posKey===x[0]);if(!es.length)return'';const last=es[0];return`<div class="card"><h3>${nm(x)} <small class="muted">${fmtD(last.date)} · ${pct(evalScore(last))}</small></h3>${bars(x[3].filter(c=>last.scores[c[0]]!=null).map(c=>({label:nm(c),v:norm(last.scores[c[0]],last.scale)})))}${es.length>1?line([{name:'',color:COLORS[0],pts:es.slice().reverse().map(e=>({x:e.date,y:evalScore(e)}))}],{min:0,max:100}):''}${es.map(e=>`<div class="log"><b>${fmtD(e.date)}</b> ${demoTag(e)} ${pct(evalScore(e))}<button class="link dng" data-act="delItem" data-k="evals" data-id="${e.id}">${L('حذف','Delete')}</button>${e.comment?`<p>${esc(e.comment)}</p>`:''}</div>`).join('')}</div>`}).join('')||`<div class="card">${emptyState(L('لا تقييمات مراكز بعد','No position evaluations yet'))}</div>`}`}
A.newPosEval=el=>{const p=P(el.dataset.id),k=$('#posSel').value,pos=POS.find(x=>x[0]===k);modal(nm(pos)+' · '+esc(p.name),evalForm(p,'pos',k),fd=>saveEval(fd,p.id,'pos',k,pos[3].map(c=>c[0])))};
// physical tab
function tabPhys(p){const groups=[...new Set(TESTS.map(t=>t[1]))];
 return`<div class="row sp"><h3>${L('الاختبارات البدنية','Physical tests')}</h3><button class="btn" data-act="newTest" data-id="${p.id}">+ ${L('نتيجة اختبار','Record result')}</button></div>
 <p class="note">${L('لا توجد معايير جاهزة. قارن اللاعب بنتائجه السابقة. تأكد أن الاختبار مناسب لعمره.','No norms provided. Compare the player with his own previous results. Make sure each test suits his age.')}</p>
 ${TESTS.map(t=>{const rs=DB.tests.filter(x=>x.playerId===p.id&&x.testKey===t[0]).sort((a,b)=>a.date.localeCompare(b.date));if(!rs.length)return'';const f=rs[0],l=rs[rs.length-1];const ch=rs.length>1?(l.value-rs[rs.length-2].value):null;const better=ch==null?null:(t[6]?ch<0:ch>0);
 return`<div class="card"><h3>${esc(L(t[3],t[4]))} <small class="muted">${L(t[1],t[2])} · ${un(t[5])}</small></h3><div class="row sp"><div><b class="big">${l.value}</b> ${un(t[5])} <small class="muted">${fmtD(l.date)}</small></div>${ch!=null?`<span class="${better?'up':ch===0?'':'dn'}">${L('عن السابق','vs previous')}: ${ch>0?'+':''}${+ch.toFixed(2)} ${un(t[5])} ${better?'▲':ch===0?'=':'▼'}</span>`:`<span class="muted">${L('أول نتيجة','First result')}</span>`}</div>${rs.length>1?line([{name:'',color:COLORS[1],pts:rs.map(r=>({x:r.date,y:r.value}))}]):''}<small class="muted">${t[6]?L('الأقل أفضل','Lower is better'):L('الأعلى أفضل','Higher is better')}</small>${rs.slice().reverse().map(r=>`<div class="log"><b>${fmtD(r.date)}</b> ${r.value} ${un(t[5])} ${demoTag(r)} ${esc(r.note||'')}<button class="link dng" data-act="delItem" data-k="tests" data-id="${r.id}">${L('حذف','Delete')}</button></div>`).join('')}</div>`}).join('')||`<div class="card">${emptyState(L('لا نتائج اختبارات','No test results yet'))}</div>`}`}
A.newTest=el=>{const p=P(el.dataset.id);modal(L('نتيجة اختبار','Test result')+' · '+esc(p.name),field(L('الاختبار','Test'),`<select name="test" id="tsel">${TESTS.map(t=>opt(t[0],L(t[1],t[2])+' · '+L(t[3],t[4])+' ('+un(t[5])+')')).join('')}</select>`)+`<div class="g2">${field(L('النتيجة','Result'),'<input name="value" inputmode="decimal" required>')}${field(L('التاريخ','Date'),`<input type="date" name="date" value="${today()}" max="${today()}" required>`)}</div>`+field(L('ملاحظة','Note'),'<input name="note" maxlength="200">'),fd=>{const v=num(fd.get('value'));if(v==null||v<0)throw new Error(L('أدخل رقماً صحيحاً','Enter a valid number'));DB.tests.push({id:uid(),playerId:p.id,testKey:fd.get('test'),date:fd.get('date'),value:v,note:fd.get('note'),by:ME.id});save();render()})};
// matches
function tabMatch(p){const ms=DB.matches.filter(m=>m.playerId===p.id).sort((a,b)=>b.date.localeCompare(a.date));
 const tot=k=>ms.reduce((s,m)=>s+(m.stats[k]||0),0);const pa=tot('passes_att');
 return`<div class="row sp"><h3>${L('إحصائيات المباريات','Match statistics')}</h3><button class="btn" data-act="newMatch" data-id="${p.id}">+ ${L('مباراة','Match')}</button></div>
 <p class="note">${I('pen')} ${L('كل الأرقام هنا مُدخلة يدوياً من المدرب. القيم المحسوبة (مثل دقة التمرير) موسومة "محسوب".','All numbers here are entered manually by the coach. Derived values (like pass accuracy) are tagged "calculated".')}</p>
 ${ms.length?`<div class="kpis">${kpi(L('مباريات','Matches'),ms.length)}${kpi(L('دقائق','Minutes'),tot('min'))}${kpi(L('أهداف','Goals'),tot('goals'))}${kpi(L('تمريرات حاسمة','Assists'),tot('assists'))}${kpi(L('دقة التمرير (محسوب)','Pass accuracy (calculated)'),pa?Math.round(tot('passes')/pa*100)+'%':'-')}${kpi(L('متوسط تقييم المدرب','Avg coach rating'),(()=>{const r=avg(ms.map(m=>m.rating));return r==null?'-':r.toFixed(1)})())}</div>
 <div class="card"><div class="tbl"><table><thead><tr><th>${L('التاريخ','Date')}</th><th>${L('الخصم','Opp.')}</th>${STATS.filter(s=>s[0]!=='passes_att').map(s=>`<th>${nm(s)}</th>`).join('')}<th>${L('دقة التمرير','Pass %')}</th><th>${L('تقييم','Rating')}</th><th></th></tr></thead><tbody>${ms.map(m=>`<tr><td>${fmtD(m.date)} ${demoTag(m)}</td><td>${esc(m.opp||'')}</td>${STATS.filter(s=>s[0]!=='passes_att').map(s=>`<td>${m.stats[s[0]]??'-'}</td>`).join('')}<td>${m.stats.passes_att?Math.round((m.stats.passes||0)/m.stats.passes_att*100)+'% <small class="muted">'+L('محسوب','calc.')+'</small>':'-'}</td><td>${m.rating??'-'}</td><td><button class="link dng" data-act="delItem" data-k="matches" data-id="${m.id}">${I('x')}</button></td></tr>${m.custom&&Object.keys(m.custom).length||m.notes?`<tr class="sub"><td colspan="${STATS.length+4}">${Object.entries(m.custom||{}).map(([k,v])=>`<span class="chip">${esc(k)}: ${esc(v)}</span>`).join(' ')} ${esc(m.notes||'')}</td></tr>`:''}`).join('')}</tbody></table></div></div>
 <div class="card"><h3>${L('تقييم المدرب عبر المباريات','Coach rating across matches')}</h3>${line([{name:'',color:COLORS[2],pts:ms.slice().reverse().filter(m=>m.rating!=null).map(m=>({x:m.date,y:m.rating}))}],{min:0,max:10})}</div>`:`<div class="card">${emptyState(L('لا مباريات مسجلة','No matches recorded'))}</div>`}`}
A.newMatch=el=>{const p=P(el.dataset.id);modal(L('مباراة','Match')+' · '+esc(p.name),`<div class="g2">${field(L('التاريخ','Date'),`<input type="date" name="date" value="${today()}" max="${today()}" required>`)}${field(L('الخصم','Opponent'),'<input name="opp" maxlength="60">')}</div><div class="skillgrid">${STATS.map(s=>`<label class="sk"><span>${nm(s)}</span><input type="number" min="0" step="1" name="st_${s[0]}" inputmode="numeric"></label>`).join('')}</div>${field(L('تقييم المدرب (0-10)','Coach rating (0-10)'),'<input type="number" name="rating" min="0" max="10" step="0.5">')}
 <p class="lbl">${L('إحصائيات مخصصة (اسم : قيمة)','Custom stats (name : value)')}</p><div class="g2"><input name="ck1" placeholder="${L('اسم','Name')}"><input name="cv1" placeholder="${L('قيمة','Value')}"><input name="ck2" placeholder="${L('اسم','Name')}"><input name="cv2" placeholder="${L('قيمة','Value')}"></div>${field(L('ملاحظات المباراة','Match notes'),'<textarea name="notes" rows="2" maxlength="600"></textarea>')}`,fd=>{const stats={};for(const s of STATS){const r=fd.get('st_'+s[0]);if(r!==''&&r!=null){const v=num(r);if(v==null||v<0)throw new Error(L('قيمة غير صحيحة: ','Invalid: ')+nm(s));stats[s[0]]=v}}
 if(stats.sot>stats.shots)throw new Error(L('التسديدات على المرمى أكبر من التسديدات','Shots on target exceed shots'));if(stats.passes>stats.passes_att)throw new Error(L('التمريرات الصحيحة أكبر من المحاولات','Completed passes exceed attempts'));if(stats.min>150)throw new Error(L('الدقائق غير منطقية','Minutes out of range'));
 const custom={};for(const i of [1,2]){const k=(fd.get('ck'+i)||'').trim();if(k)custom[k]=fd.get('cv'+i)}const rt=fd.get('rating')===''?null:num(fd.get('rating'));if(rt!=null&&(rt<0||rt>10))throw new Error(L('التقييم 0-10','Rating 0-10'));
 if(!Object.keys(stats).length&&rt==null)throw new Error(L('أدخل بيانات','Enter some data'));DB.matches.push({id:uid(),playerId:p.id,date:fd.get('date'),opp:fd.get('opp'),stats,custom,rating:rt,notes:fd.get('notes'),source:'manual'});save();render()})};
// attendance tab
function tabAtt(p){const rs=DB.att.filter(a=>a.playerId===p.id).sort((a,b)=>b.date.localeCompare(a.date));const cnt=s=>rs.filter(a=>a.status===s).length;const durs=rs.filter(a=>a.duration),rp=rs.filter(a=>a.rpe);
 const months={};rs.forEach(a=>{const m=a.date.slice(0,7);(months[m]=months[m]||[]).push(a)});
 return`<div class="kpis">${kpi(L('نسبة الحضور','Attendance'),pct(attendancePct(p.id)))}${kpi(L('حاضر','Present'),cnt('present'))}${kpi(L('متأخر','Late'),cnt('late'))}${kpi(L('غائب','Absent'),cnt('absent'))}${kpi(L('بعذر','Excused'),cnt('excused'))}${kpi(L('متوسط الجهد المُدرك','Avg perceived effort'),rp.length?avg(rp.map(a=>a.rpe)).toFixed(1):'-')}</div>
 <div class="card"><h3>${L('الحضور الشهري','Monthly attendance')}</h3>${Object.keys(months).sort().reverse().map(m=>{const ar=months[m];const c=ar.filter(a=>a.status!=='excused');return`<div class="lrow"><b>${m}</b><span>${c.length?Math.round(c.filter(a=>a.status==='present'||a.status==='late').length/c.length*100)+'%':'-'} · ${ar.length} ${L('سجل','records')}</span></div>`}).join('')||`<p class="muted">${L('لا سجلات. سجّل الحضور من صفحة الحضور.','No records. Take attendance from the Attendance page.')}</p>`}</div>
 <div class="card"><h3>${L('السجل','Log')}</h3>${rs.slice(0,40).map(a=>`<div class="lrow"><span>${fmtD(a.date)} · ${a.kind==='match'?L('مباراة','Match'):L('تدريب','Training')} ${demoTag(a)}</span><span>${statusLbl(a.status)}${a.participation?' · '+L('مشاركة','part.')+' '+a.participation+'/5':''}${a.rpe?' · RPE '+a.rpe:''}${a.duration?' · '+a.duration+L(' د',' min'):''}</span></div>${a.note?`<p class="sub">${esc(a.note)}</p>`:''}`).join('')}</div>`}
const statusLbl=s=>({present:L('حاضر','Present'),absent:L('غائب','Absent'),late:L('متأخر','Late'),excused:L('بعذر','Excused')}[s]||s);
// plan tab
function tabPlan(p){const goals=DB.goals.filter(g=>g.playerId===p.id).sort((a,b)=>(a.status==='done')-(b.status==='done')||(a.target||'9').localeCompare(b.target||'9'));
 const revs=DB.reviews.filter(r=>r.playerId===p.id&&(r.kind==='weekly'||r.kind==='monthly')).sort((a,b)=>b.date.localeCompare(a.date));const done=goals.filter(g=>g.status==='done').length;
 return`<div class="row sp"><h3>${L('خطة التطوير الفردية','Individual development plan')} <small class="muted">${done}/${goals.length} ${L('مكتمل','done')}</small></h3><div class="row"><button class="btn" data-act="newGoal" data-id="${p.id}">+ ${L('هدف','Goal')}</button><button class="btn ghost" data-act="newReview" data-id="${p.id}">+ ${L('مراجعة','Review')}</button></div></div>
 ${goals.length?goals.map(g=>{const late=g.status!=='done'&&g.target&&g.target<today();return`<div class="card goal ${g.status==='done'?'done':''}"><div class="row sp"><b>${esc(g.title)} ${demoTag(g)}</b><span class="chip ${late?'vlo':g.status==='done'?'hi':''}">${g.status==='done'?L('تحقق','Done'):late?L('تجاوز الموعد','Overdue'):g.status==='prog'?L('جارٍ','In progress'):L('جديد','New')}</span></div>
 <p class="muted">${g.skill?L('المهارة','Skill')+': '+esc(skillName(g.skill))+' · ':''}${g.target?L('الموعد','Target')+': '+fmtD(g.target):''}</p>${g.exercise?`<p>${I('run')} ${esc(g.exercise)}</p>`:''}${(g.notes||[]).map(n=>`<p class="sub">${fmtD(n.d)}: ${esc(n.t)}</p>`).join('')}
 <div class="row"><button class="btn ghost sm" data-act="goalNote" data-id="${g.id}">${L('تسجيل تحسن/ملاحظة','Add progress/feedback')}</button>${g.status!=='done'?`<button class="btn sm" data-act="goalDone" data-id="${g.id}">${I('check')} ${L('تحقق','Mark done')}</button>`:`<button class="btn ghost sm" data-act="goalReopen" data-id="${g.id}">${L('إعادة فتح','Reopen')}</button>`}<button class="link dng" data-act="delItem" data-k="goals" data-id="${g.id}">${L('حذف','Delete')}</button></div></div>`}).join(''):`<div class="card">${emptyState(L('لا أهداف. أضف هدفاً أو اطلب من المساعد اقتراح خطة.','No goals. Add one or ask the assistant to propose a plan.'))}</div>`}
 <div class="card"><h3>${L('المراجعات الأسبوعية والشهرية','Weekly & monthly reviews')}</h3>${revs.length?revs.map(r=>`<div class="log"><b>${fmtD(r.date)}</b> <span class="chip">${r.kind==='weekly'?L('أسبوعية','Weekly'):L('شهرية','Monthly')}</span> ${demoTag(r)}<button class="link dng" data-act="delItem" data-k="reviews" data-id="${r.id}">${L('حذف','Delete')}</button><p>${esc(r.text)}</p></div>`).join(''):`<p class="muted">${L('لا مراجعات','No reviews')}</p>`}</div>`}
A.newGoal=(el,pre)=>{const p=P(el.dataset.id);pre=pre||{};modal(L('هدف تطوير','Development goal'),field(L('الهدف *','Goal *'),`<input name="title" required maxlength="120" value="${esc(pre.title||'')}">`)+field(L('المهارة المرتبطة','Related skill'),`<select name="skill">${opt('',L('بدون','None'))}${[...allSkills('tech'),...allSkills('tac')].map(s=>opt(s[0],nm(s),pre.skill)).join('')}</select>`)+field(L('التمرين المقترح','Assigned exercise'),`<textarea name="exercise" rows="2" maxlength="300">${esc(pre.exercise||'')}</textarea>`)+field(L('تاريخ الإنجاز المستهدف','Target date'),`<input type="date" name="target" min="${today()}">`),fd=>{if(!fd.get('title').trim())throw new Error(L('اكتب الهدف','Enter the goal'));DB.goals.push({id:uid(),playerId:p.id,title:fd.get('title').trim(),skill:fd.get('skill'),exercise:fd.get('exercise'),target:fd.get('target'),status:'new',notes:[],created:today()});save();render()})};
A.goalNote=el=>modal(L('تقدم / ملاحظة','Progress / feedback'),field(L('النص','Text'),'<textarea name="t" rows="3" maxlength="500" required></textarea>'),fd=>{if(!fd.get('t').trim())throw new Error(L('اكتب نصاً','Enter text'));const g=DB.goals.find(x=>x.id===el.dataset.id);g.notes.push({d:today(),t:fd.get('t').trim()});if(g.status==='new')g.status='prog';save();render()});
A.goalDone=el=>{const g=DB.goals.find(x=>x.id===el.dataset.id);g.status='done';g.doneOn=today();save();render()};
A.goalReopen=el=>{const g=DB.goals.find(x=>x.id===el.dataset.id);g.status='prog';save();render()};
A.newReview=el=>modal(L('مراجعة تطوير','Development review'),field(L('النوع','Type'),`<select name="kind">${opt('weekly',L('أسبوعية','Weekly'))}${opt('monthly',L('شهرية','Monthly'))}</select>`)+field(L('التاريخ','Date'),`<input type="date" name="date" value="${today()}" max="${today()}">`)+field(L('ملخص وتغذية راجعة','Summary & feedback'),'<textarea name="text" rows="4" maxlength="1000" required></textarea>'),fd=>{if(!fd.get('text').trim())throw new Error(L('اكتب المراجعة','Write the review'));DB.reviews.push({id:uid(),playerId:el.dataset.id,kind:fd.get('kind'),date:fd.get('date'),text:fd.get('text').trim()});save();render()});
'use strict';
// ---------- Attendance page ----------
let attState={squad:'',date:today(),kind:'training',month:today().slice(0,7)};
function viewAtt(){const sq=mySquads();if(!attState.squad&&sq[0])attState.squad=sq[0].id;const ps=DB.players.filter(p=>p.squadId===attState.squad&&canSee(p.id));
 const ex=id=>DB.att.find(a=>a.playerId===id&&a.date===attState.date&&a.kind===attState.kind)||{};
 return pageHead(L('الحضور والمتابعة','Attendance & training'))+(sq.length?`<div class="card"><div class="filters"><select id="as">${sq.map(s=>opt(s.id,s.name,attState.squad)).join('')}</select><input type="date" id="ad" value="${attState.date}" max="${today()}"><select id="ak">${opt('training',L('تدريب','Training'),attState.kind)}${opt('match',L('مباراة','Match'),attState.kind)}</select></div>
 <form id="attf" novalidate><div class="g2">${field(L('مدة الحصة (دقيقة)','Session duration (min)'),`<input type="number" name="dur" min="0" max="300" value="${(ps.map(p=>ex(p.id).duration).find(Boolean))||''}">`)}${field(L('ملاحظة الحصة','Session note'),'<input name="snote" maxlength="200">')}</div>
 <div class="tbl"><table class="att"><thead><tr><th>${L('اللاعب','Player')}</th><th>${L('الحالة','Status')}</th><th>${L('مشاركة 1-5','Particip. 1-5')}</th><th>${L('جهد مُدرك 1-10','Effort 1-10')}</th><th>${L('ملاحظة','Note')}</th></tr></thead><tbody>${ps.map(p=>{const e=ex(p.id);return`<tr><td>${esc(p.name)} ${demoTag(p)}</td><td><select name="st_${p.id}">${opt('',L('— لم يُسجل','— not set'),e.status)}${['present','late','absent','excused'].map(s=>opt(s,statusLbl(s),e.status)).join('')}</select></td><td><input type="number" min="1" max="5" name="pa_${p.id}" value="${e.participation||''}"></td><td><input type="number" min="1" max="10" name="rp_${p.id}" value="${e.rpe||''}"></td><td><input name="nt_${p.id}" maxlength="150" value="${esc(e.note||'')}"></td></tr>`}).join('')||`<tr><td colspan="5" class="muted">${L('لا لاعبين في الفريق','No players in squad')}</td></tr>`}</tbody></table></div>
 ${ps.length?`<div class="row"><button class="btn" type="submit">${L('حفظ الحضور','Save attendance')}</button><button type="button" class="btn ghost" data-act="allPresent">${L('الكل حاضر','All present')}</button></div>`:''}</form></div>
 <div class="card"><h3>${L('تقرير الحضور الشهري','Monthly attendance report')}</h3><div class="filters"><input type="month" id="am" value="${attState.month}"><button class="btn ghost sm" data-act="attCsv">${L('تصدير جدول CSV','Export CSV')}</button></div>${monthAttTable(attState.squad,attState.month)}</div>`:`<div class="card">${emptyState(L('لا فرق متاحة','No squads available'))}</div>`)}
function monthRows(squad,month){return DB.players.filter(p=>p.squadId===squad&&canSee(p.id)).map(p=>{const r=DB.att.filter(a=>a.playerId===p.id&&a.date.slice(0,7)===month);const c=s=>r.filter(a=>a.status===s).length;const cn=r.filter(a=>a.status!=='excused');return{p,present:c('present'),late:c('late'),absent:c('absent'),excused:c('excused'),total:r.length,pct:cn.length?Math.round((c('present')+c('late'))/cn.length*100):null,part:avg(r.map(a=>a.participation))}})}
function monthAttTable(squad,month){const rows=monthRows(squad,month);return`<div class="tbl"><table><thead><tr><th>${L('اللاعب','Player')}</th><th>${L('حاضر','Present')}</th><th>${L('متأخر','Late')}</th><th>${L('غائب','Absent')}</th><th>${L('بعذر','Excused')}</th><th>%</th><th>${L('مشاركة','Part.')}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.p.name)}</td><td>${r.present}</td><td>${r.late}</td><td>${r.absent}</td><td>${r.excused}</td><td>${r.pct==null?'-':r.pct+'%'}</td><td>${r.part==null?'-':r.part.toFixed(1)}</td></tr>`).join('')}</tbody></table></div>`}
A.allPresent=()=>$$('#attf select[name^=st_]').forEach(s=>s.value='present');
A.attCsv=()=>{const rows=monthRows(attState.squad,attState.month);downloadBlob(`attendance-${attState.month}.csv`,'text/csv','\ufeff'+toCsv([['Player','Present','Late','Absent','Excused','Attendance %','Avg participation'],...rows.map(r=>[r.p.name,r.present,r.late,r.absent,r.excused,r.pct??'',r.part==null?'':r.part.toFixed(1)])]))};
const toCsv=rows=>rows.map(r=>r.map(c=>{c=String(c??'');return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')).join('\n');
function bindAtt(){const g=id=>$(id);if(!g('#as'))return;g('#as').onchange=e=>{attState.squad=e.target.value;render()};g('#ad').onchange=e=>{if(e.target.value&&e.target.value<=today()){attState.date=e.target.value;render()}};g('#ak').onchange=e=>{attState.kind=e.target.value;render()};g('#am').onchange=e=>{attState.month=e.target.value||attState.month;render()};
 const f=$('#attf');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);const dur=d.get('dur')?num(d.get('dur')):null;if(dur!=null&&(dur<0||dur>300))return toast(L('مدة غير منطقية','Duration out of range'),true);let n=0;
 for(const p of DB.players.filter(p=>p.squadId===attState.squad&&canSee(p.id))){const st=d.get('st_'+p.id);DB.att=DB.att.filter(a=>!(a.playerId===p.id&&a.date===attState.date&&a.kind===attState.kind));if(!st)continue;const pa=d.get('pa_'+p.id),rp=d.get('rp_'+p.id);
  if(pa&&(num(pa)<1||num(pa)>5))return toast(L('المشاركة 1-5','Participation 1-5'),true);if(rp&&(num(rp)<1||num(rp)>10))return toast(L('الجهد 1-10','Effort 1-10'),true);
  DB.att.push({id:uid(),playerId:p.id,date:attState.date,kind:attState.kind,status:st,participation:pa?num(pa):null,rpe:rp?num(rp):null,duration:dur,note:(d.get('nt_'+p.id)||'')+(d.get('snote')?(d.get('nt_'+p.id)?' · ':'')+d.get('snote'):'')});n++}
 save();toast(L(`تم حفظ ${n} سجل`,`Saved ${n} records`));render()}}
// ---------- Compare ----------
let cmp={ids:[],crit:null,squad:''};
function viewCompare(){const ps=myPlayers().filter(p=>!cmp.squad||p.squadId===cmp.squad);const skills=[...allSkills('tech'),...allSkills('tac')];if(!cmp.crit)cmp.crit=skills.map(s=>s[0]);
 const sel=cmp.ids.filter(id=>canSee(id)).map(P).filter(Boolean);
 return pageHead(L('مقارنة اللاعبين','Compare players'))+`<div class="card"><div class="filters"><select id="cs">${opt('',L('كل الفرق','All squads'),cmp.squad)}${mySquads().map(s=>opt(s.id,s.name,cmp.squad)).join('')}</select></div><p class="lbl">${L('اختر من 2 إلى 4 لاعبين','Pick 2–4 players')}</p><div class="chips">${ps.map(p=>`<label class="chk pill"><input type="checkbox" class="cpl" value="${p.id}" ${cmp.ids.includes(p.id)?'checked':''}> ${esc(p.name)}</label>`).join('')||`<span class="muted">${L('لا لاعبين','No players')}</span>`}</div>
 <details><summary>${L('تخصيص معايير المقارنة','Customize criteria')}</summary><div class="chips">${skills.map(s=>`<label class="chk pill"><input type="checkbox" class="ccr" value="${s[0]}" ${cmp.crit.includes(s[0])?'checked':''}> ${esc(nm(s))}</label>`).join('')}</div></details></div>`+(sel.length>=2?compareOut(sel):`<p class="muted">${L('اختر لاعبين على الأقل','Select at least two players')}</p>`)+`<p class="note">${L('المقارنة لوصف الفروق الحالية فقط. لا تُصنَّف الأطفال كموهوبين أو غير موهوبين من تقييم واحد؛ النمو والعمر النسبي يؤثران كثيراً.','Comparison describes current differences only. Never label children talented or untalented from one evaluation; growth and relative age matter a lot.')}</p>`}
function devRate(pid){const ev=[...playerEvals(pid,'tech'),...playerEvals(pid,'tac')].sort((a,b)=>a.date.localeCompare(b.date));const t=playerEvals(pid,'tech');if(t.length<2)return null;const a=evalScore(t[0]),b=evalScore(t[t.length-1]);const days=(new Date(t[t.length-1].date)-new Date(t[0].date))/864e5;return{delta:b-a,perMonth:days>=14?(b-a)/days*30:null,n:t.length}}
function compareOut(sel){const crit=cmp.crit;const m=sel.map(p=>{const t=latestSkillMap(p.id,'tech'),c=latestSkillMap(p.id,'tac');const all={...t,...c};const ph=physicalProgress(p.id);return{p,all,tech:avg(Object.keys(t).filter(k=>crit.includes(k)).map(k=>t[k])),tac:avg(Object.keys(c).filter(k=>crit.includes(k)).map(k=>c[k])),phys:ph.length?avg(ph.map(x=>x.imp)):null,dev:devRate(p.id),att:attendancePct(p.id)}});
 const lab=[...allSkills('tech'),...allSkills('tac')].filter(s=>crit.includes(s[0]));
 const same=sel.every(p=>p.pos===sel[0].pos);let posBlock='';if(same){const pos=POS.find(x=>x[0]===sel[0].pos);const ms=sel.map(p=>{const es=DB.evals.filter(e=>e.playerId===p.id&&e.type==='pos'&&e.posKey===pos[0]).sort((a,b)=>a.date.localeCompare(b.date));return es.length?es[es.length-1]:null});
  posBlock=`<div class="card"><h3>${L('مهارات المركز','Position skills')}: ${nm(pos)}</h3>${ms.some(Boolean)?`<div class="tbl"><table><thead><tr><th></th>${sel.map(p=>`<th>${esc(p.name)}</th>`).join('')}</tr></thead><tbody>${pos[3].map(c=>`<tr><td>${nm(c)}</td>${ms.map(e=>`<td>${e&&e.scores[c[0]]!=null?pct(norm(e.scores[c[0]],e.scale)):'-'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p class="muted">${L('لا تقييمات لهذا المركز','No evaluations for this position')}</p>`}</div>`}else posBlock=`<p class="note">${L('اللاعبون بمراكز مختلفة، اختر لاعبين من نفس المركز لمقارنة مهارات المركز.','Players have different positions; pick players from the same position to compare position skills.')}</p>`;
 return`<div class="grid2"><div class="card"><h3>${L('الرادار','Radar')}</h3>${radar(lab.map(nm),m.map((x,i)=>({name:x.p.name,color:COLORS[i],data:lab.map(s=>x.all[s[0]]??null)})),340)}</div>
 <div class="card"><h3>${L('المقاييس','Metrics')}</h3><div class="tbl"><table><thead><tr><th></th>${m.map(x=>`<th>${esc(x.p.name)}</th>`).join('')}</tr></thead><tbody>
 <tr><td>${L('تقني (المعايير المختارة)','Technical (selected)')}</td>${m.map(x=>`<td>${pct(x.tech)}</td>`).join('')}</tr><tr><td>${L('تكتيكي (المختارة)','Tactical (selected)')}</td>${m.map(x=>`<td>${pct(x.tac)}</td>`).join('')}</tr>
 <tr><td>${L('تقدم بدني ذاتي','Physical self-progress')}</td>${m.map(x=>`<td>${x.phys==null?'-':(x.phys>=0?'+':'')+Math.round(x.phys)+'%'}</td>`).join('')}</tr>
 <tr><td>${L('معدل التطور الفني','Technical development')}</td>${m.map(x=>`<td>${x.dev?(x.dev.delta>=0?'+':'')+x.dev.delta.toFixed(1)+L(' نقطة',' pts')+(x.dev.perMonth!=null?`<br><small class="muted">${x.dev.perMonth.toFixed(1)}/${L('شهر','mo')}</small>`:'')+`<br><small class="muted">${x.dev.n} ${L('تقييمات','evals')}</small>`:'<span class="muted">'+L('يحتاج تقييمين','needs 2 evals')+'</span>'}</td>`).join('')}</tr>
 <tr><td>${L('الحضور','Attendance')}</td>${m.map(x=>`<td>${pct(x.att)}</td>`).join('')}</tr></tbody></table></div></div></div>${posBlock}`}
function bindCompare(){const s=$('#cs');if(!s)return;s.onchange=e=>{cmp.squad=e.target.value;render()};$$('.cpl').forEach(c=>c.onchange=()=>{let ids=$$('.cpl').filter(x=>x.checked).map(x=>x.value);if(ids.length>4){c.checked=false;toast(L('حد أقصى 4 لاعبين','Max 4 players'),true);ids=ids.filter(i=>i!==c.value)}cmp.ids=ids;render()});$$('.ccr').forEach(c=>c.onchange=()=>{cmp.crit=$$('.ccr').filter(x=>x.checked).map(x=>x.value);render()})}
// ---------- Tests library ----------
function viewTests(){return pageHead(L('مكتبة الاختبارات البدنية','Physical test library'))+`<p class="note">${L('وصف عام لإجراء الاختبارات. لا نقدم معايير أو أرقاماً مرجعية لأن المعايير تختلف حسب العمر والبيئة. راجع مصدراً رسمياً للبروتوكول قبل الاعتماد على النتائج.','General descriptions only. No norms or reference numbers are provided because they depend on age and environment. Check a formal source for the exact protocol before relying on results.')}</p>`+
 [...new Set(TESTS.map(t=>t[1]))].map(g=>`<h3 class="gh">${L(TESTS.find(t=>t[1]===g)[1],TESTS.find(t=>t[1]===g)[2])}</h3>`+TESTS.filter(t=>t[1]===g).map(t=>`<details class="card"><summary><b>${L(t[3],t[4])}</b> <small class="muted">${un(t[5])} · ${t[6]?L('الأقل أفضل','lower is better'):L('الأعلى أفضل','higher is better')}</small></summary><p><b>${L('الهدف','Purpose')}:</b> ${L(t[7],t[8])}</p><p><b>${L('الأدوات','Equipment')}:</b> ${L(t[9],t[10])}</p><p><b>${L('البروتوكول','Protocol')}:</b> ${L(t[11],t[12])}</p><p><b>${L('وحدة القياس','Unit')}:</b> ${un(t[5])}</p>${LESSONS['test:'+t[0]]?`<h4 class="lh">${L('الدرس الكامل','Full lesson')}</h4><div class="lbody">${renderLessonBody(LESSONS['test:'+t[0]])}</div>`:''}</details>`).join('')).join('')}
// ---------- Learn ----------
// ---------- Deep lessons renderer ----------
function renderLessonBody(l){return `${l.intro?`<p class="lintro">${esc(l.intro)}</p>`:''}${l.dgm?lessonDiagram(l.dgm):''}${(l.secs||[]).map(s=>`<h4 class="lh">${esc(s[0])}</h4><p>${esc(s[1])}</p>`).join('')}${l.steps?`<h4 class="lh">${L('خطوات التنفيذ','Steps')}</h4><ol class="lsteps">${l.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}${l.example?`<h4 class="lh">${L('مثال عملي','Practical example')}</h4><p class="lexample">${esc(l.example)}</p>`:''}${l.mistakes?`<h4 class="lh">${L('أخطاء شائعة','Common mistakes')}</h4><ul class="lmist">${l.mistakes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${l.terms?`<h4 class="lh">${L('مصطلحات مهمة','Key terms')}</h4><dl class="lterms">${l.terms.map(t=>`<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join('')}</dl>`:''}${l.src?`<p class="lsrc">${I('book')} ${L('المصادر التي اعتمد عليها هذا الدرس','Sources this lesson is based on')}: ${esc(l.src)}</p>`:''}`}
function lessonItem(k){const l=LESSONS[k];if(!l)return'';return `<details class="card lesson"><summary><b>${esc(l.t)}</b></summary><div class="lbody">${renderLessonBody(l)}</div></details>`}
function lessonCount(){return Object.keys(LESSONS).length}
function viewLearn(){
 const cats=[['edu',L('أساسيات التقييم والمتابعة','Evaluation fundamentals'),EDU.map(e=>'edu:'+e[0])],
 ['test',L('دروس الاختبارات البدنية','Physical test lessons'),TESTS.map(t=>'test:'+t[0])],
 ['tech',L('دروس المهارات الفنية','Technical skill lessons'),TECH.map(t=>'tech:'+t[0])],
 ['tac',L('دروس المهارات التكتيكية','Tactical skill lessons'),TAC.map(t=>'tac:'+t[0])],
 ['pos',L('دروس المراكز','Position lessons'),POS.map(p=>'pos:'+p[0])]];
 const total=lessonCount();
 return pageHead(L('المركز التعليمي','Educational center'))+
 `<p class="note">${L('دروس كاملة بشرح مفصّل: عدد الدروس المتاحة الآن','Full lessons with detailed explanation. Lessons available now')}: <b>${total}</b>. ${L('المحتوى التعليمي باللغة العربية، وكل درس يذكر مصادره التي اعتمد عليها فعلاً.','Lesson content is in Arabic; every lesson lists the sources it actually used.')}</p>`+
 cats.map(c=>{const items=c[2].filter(k=>LESSONS[k]);if(!items.length)return'';return `<h3 class="gh">${c[1]} <small class="muted">(${items.length})</small></h3>`+items.map(lessonItem).join('')}).join('')}
'use strict';
// ---------- Local assistant (rule-based, offline, uses only recorded data) ----------
function analyze(pid){const evs=[...playerEvals(pid,'tech'),...playerEvals(pid,'tac')].sort((a,b)=>a.date.localeCompare(b.date));const keys={};
 for(const e of evs)for(const[k,v]of Object.entries(e.scores))(keys[k]=keys[k]||[]).push({d:e.date,v:norm(v,e.scale),own:evalScore(e)});
 const sk=Object.entries(keys).map(([k,a])=>({k,n:a.length,first:a[0].v,last:a[a.length-1].v,delta:a.length>1?a[a.length-1].v-a[0].v:null,below:a.filter(x=>x.v<x.own).length,lastV:a[a.length-1].v}));
 const tech=playerEvals(pid,'tech'),tac=playerEvals(pid,'tac');return{n:evs.length,nt:tech.length,nc:tac.length,from:evs[0]&&evs[0].date,to:evs.length&&evs[evs.length-1].date,sk,evs}}
const basis=a=>L(`الأساس: ${a.nt} تقييم فني و${a.nc} تقييم تكتيكي (${fmtD(a.from)} إلى ${fmtD(a.to)}). هذه قراءة للبيانات المسجلة فقط وليست حكماً نهائياً.`,`Basis: ${a.nt} technical and ${a.nc} tactical evaluations (${fmtD(a.from)} to ${fmtD(a.to)}). A reading of recorded data only, not a final judgement.`);
const noData=()=>L('لا توجد تقييمات كافية. سجّل تقييماً واحداً على الأقل ثم اسألني مرة أخرى. لن أخمّن أرقاماً غير موجودة.','Not enough evaluations. Record at least one and ask again. I will not guess missing numbers.');
function aTrends(pid){const a=analyze(pid);if(!a.n)return noData();const m=a.sk.filter(s=>s.delta!=null);if(!m.length)return L('عندي تقييم واحد فقط لكل مهارة، لا يمكن حساب اتجاه. أحتاج تقييماً ثانياً.','Only one score per skill so far; a trend cannot be calculated. A second evaluation is needed.')+'\n'+basis(a);
 const up=m.filter(s=>s.delta>=5).sort((x,y)=>y.delta-x.delta),dn=m.filter(s=>s.delta<=-5).sort((x,y)=>x.delta-y.delta),fl=m.length-up.length-dn.length;
 return(up.length?L('تحسّن: ','Improved: ')+up.slice(0,4).map(s=>`${skillName(s.k)} (+${Math.round(s.delta)})`).join('، ')+'\n':'')+(dn.length?L('تراجع: ','Declined: ')+dn.slice(0,4).map(s=>`${skillName(s.k)} (${Math.round(s.delta)})`).join('، ')+'\n':'')+L(`ثابت تقريباً (أقل من 5 نقاط): ${fl} مهارة`,`About the same (under 5 pts): ${fl} skills`)+'\n'+(a.n<3?L('تنبيه: التقييمات قليلة، والتغير قد يكون بسبب ظروف يوم التقييم.','Note: few evaluations; changes may reflect the day of evaluation.')+'\n':'')+basis(a)}
function weakList(pid){const a=analyze(pid);const rec=a.sk.filter(s=>s.n>=2&&s.below>=2&&s.below/s.n>=.6).sort((x,y)=>x.lastV-y.lastV);return{a,rec}}
function aWeak(pid){const{a,rec}=weakList(pid);if(!a.n)return noData();if(!rec.length){const low=a.sk.slice().sort((x,y)=>x.lastV-y.lastV).slice(0,3);return L('لا توجد نقطة ضعف متكررة مثبتة بعد (أحتاج مهارة تظهر أقل من متوسط اللاعب في تقييمين على الأقل). الأقل حالياً: ','No recurring weakness is established yet (a skill must be below the player\'s own average in 2+ evaluations). Lowest now: ')+low.map(s=>`${skillName(s.k)} ${Math.round(s.lastV)}%`).join('، ')+'\n'+basis(a)}
 return L('نقاط ضعف تتكرر: ','Recurring weaknesses: ')+'\n'+rec.slice(0,4).map(s=>`• ${skillName(s.k)} — ${L(`أقل من متوسطه في ${s.below} من ${s.n} تقييمات، آخر درجة ${Math.round(s.lastV)}%`,`below his average in ${s.below} of ${s.n} evaluations, latest ${Math.round(s.lastV)}%`)}`).join('\n')+'\n'+basis(a)}
function priorities(pid){const{a,rec}=weakList(pid);const ord=[...rec.map(s=>s.k)];for(const s of a.sk.slice().sort((x,y)=>x.lastV-y.lastV)){if(!ord.includes(s.k))ord.push(s.k)}return{a,list:ord.slice(0,3)}}
const drillOf=k=>DRILLS[k]?L(DRILLS[k][0],DRILLS[k][1]):null;
function aPrior(pid){const{a,list}=priorities(pid);if(!a.n)return noData();return L('أولويات التطوير المقترحة (اثنتان إلى ثلاث فقط حتى لا يتشتت اللاعب):','Suggested development priorities (two to three only, to avoid overloading):')+'\n'+list.map((k,i)=>`${i+1}. ${skillName(k)}`).join('\n')+'\n'+basis(a)}
function aDrills(pid){const{a,list}=priorities(pid);if(!a.n)return noData();return L('تمارين مقترحة (عامة، عدّلها حسب عمر اللاعب وإمكانياتك):','Suggested drills (general; adapt to age and resources):')+'\n'+list.map(k=>`• ${skillName(k)}: ${drillOf(k)||L('لا يوجد تمرين جاهز لهذه المهارة المخصصة؛ أضف تمريناً بنفسك.','No ready drill for this custom skill; add your own.')}`).join('\n')+'\n'+basis(a)}
function aExplain(pid){const a=analyze(pid);if(!a.n)return noData();const s=playerScores(pid),sw=strongWeak(pid);const lv=v=>v==null?'':v>=80?L('مستوى عالٍ','high'):v>=60?L('جيد','good'):v>=40?L('متوسط ويحتاج عمل','medium, needs work'):L('ضعيف حالياً ويحتاج اهتماماً','low for now, needs attention');
 return L(`ببساطة: متوسط تقييمك الفني ${pct(s.tech)} (${lv(s.tech)}) والتكتيكي ${pct(s.tac)} (${lv(s.tac)}). `,`In simple terms: technical average ${pct(s.tech)} (${lv(s.tech)}), tactical ${pct(s.tac)} (${lv(s.tac)}). `)+(sw.n>=2?L(`الأقوى: ${sw.strong.map(e=>skillName(e[0])).join('، ')}. الأحوج للعمل: ${sw.weak.map(e=>skillName(e[0])).join('، ')}. `,`Strongest: ${sw.strong.map(e=>skillName(e[0])).join(', ')}. Needs work: ${sw.weak.map(e=>skillName(e[0])).join(', ')}. `):'')+L('الدرجات نسبة من أعلى درجة في مقياس المدرب، وهي رأي المدرب وقت التقييم.','Scores are a % of the coach\'s scale maximum and reflect the coach\'s opinion at the time.')+'\n'+basis(a)}
function aCompare(pid){const t=playerEvals(pid,'tech');if(t.length<2)return L('أحتاج تقييمين فنيين على الأقل للمقارنة بين السابق والحالي.','Need at least two technical evaluations to compare previous and current.');const a=t[t.length-2],b=t[t.length-1];
 const ch=Object.keys(b.scores).filter(k=>a.scores[k]!=null).map(k=>({k,d:norm(b.scores[k],b.scale)-norm(a.scores[k],a.scale)}));return L(`المقارنة بين ${fmtD(a.date)} و${fmtD(b.date)}: المتوسط ${pct(evalScore(a))} ← ${pct(evalScore(b))}.`,`Between ${fmtD(a.date)} and ${fmtD(b.date)}: average ${pct(evalScore(a))} → ${pct(evalScore(b))}.`)+'\n'+(ch.length?ch.sort((x,y)=>y.d-x.d).map(c=>`• ${skillName(c.k)}: ${c.d>0?'+':''}${Math.round(c.d)}`).join('\n'):L('لا مهارات مشتركة بين التقييمين.','No shared skills between the two.'))}
function aReport(pid){const p=P(pid),a=analyze(pid);if(!a.n)return noData();const sw=strongWeak(pid),s=playerScores(pid),{list}=priorities(pid);
 return L(`ملخص مقترح للتقرير (راجعه وعدّله قبل الاستخدام):\n${p.name} (${age(p.dob)??'-'} سنة، ${posName(p.pos)}). متوسط التقييم الفني ${pct(s.tech)} والتكتيكي ${pct(s.tac)}${s.att!=null?` ونسبة الحضور ${pct(s.att)}`:''}. `,`Suggested report summary (review and edit before use):\n${p.name} (${age(p.dob)??'-'} y, ${posName(p.pos)}). Technical average ${pct(s.tech)}, tactical ${pct(s.tac)}${s.att!=null?`, attendance ${pct(s.att)}`:''}. `)+(sw.n>=2?L(`أبرز نقاط القوة: ${sw.strong.map(e=>skillName(e[0])).join('، ')}. `,`Main strengths: ${sw.strong.map(e=>skillName(e[0])).join(', ')}. `):'')+L(`التركيز المقترح في الفترة القادمة: ${list.map(skillName).join('، ')}.`,`Suggested focus next: ${list.map(skillName).join(', ')}.`)+'\n'+basis(a)}
function aPlan(pid){const{a,list}=priorities(pid);if(!a.n)return{text:noData(),goals:[]};const goals=list.map(k=>({title:L(`تحسين ${skillName(k)}`,`Improve ${skillName(k)}`),skill:k,exercise:drillOf(k)||''}));
 return{text:L('خطة مقترحة (لم تُحفظ بعد):','Proposed plan (not saved yet):')+'\n'+goals.map((g,i)=>`${i+1}. ${g.title}${g.exercise?' — '+g.exercise:''}`).join('\n')+'\n'+basis(a),goals}}
let asst={pid:'',out:'',pendingPlan:null};
function viewAssistant(id){if(id)asst.pid=id;const ps=myPlayers();if(!asst.pid&&ps[0])asst.pid=ps[0].id;
 return pageHead(L('مساعد تطوير اللاعب','Player development assistant'))+`<div class="card"><p class="note">${L('يعمل على جهازك بدون إنترنت أو خدمات مدفوعة. يحلل البيانات المسجلة فقط، ولا يخترع أرقاماً، ولا يدّعي يقيناً.','Runs on your device with no internet or paid services. Analyses recorded data only, never invents numbers, never claims certainty.')}</p>
 ${ps.length?`<select id="asp">${ps.map(p=>opt(p.id,p.name,asst.pid)).join('')}</select><div class="chips">${[['trends','الاتجاهات','Trends'],['weak','نقاط الضعف المتكررة','Recurring weaknesses'],['prior','الأولويات','Priorities'],['drills','تمارين','Drills'],['plan','خطة فردية','Individual plan'],['explain','اشرح بالعربي البسيط','Explain simply'],['compare','السابق والحالي','Previous vs current'],['report','ملخص تقرير','Report summary']].map(c=>`<button class="btn ghost sm" data-act="ask" data-q="${c[0]}">${L(c[1],c[2])}</button>`).join('')}</div>
 <form id="askf" class="row"><input id="askq" placeholder="${L('اكتب سؤالك: مثال: ما نقاط ضعفه؟','Type a question, e.g. what are his weaknesses?')}" maxlength="200"><button class="btn" type="submit">${L('اسأل','Ask')}</button></form>
 <pre class="out" id="aout">${esc(asst.out)||L('اختر سؤالاً سريعاً أو اكتب سؤالك.','Pick a quick question or type one.')}</pre>${asst.pendingPlan?`<button class="btn" data-act="savePlan">${L('حفظ الخطة كأهداف للاعب','Save plan as goals for the player')}</button>`:''}`:emptyState(L('أضف لاعبين أولاً','Add players first'))}</div>`}
function runAsk(q,pid){asst.pendingPlan=null;const f={trends:aTrends,weak:aWeak,prior:aPrior,drills:aDrills,explain:aExplain,compare:aCompare,report:aReport};
 if(q==='plan'){const r=aPlan(pid);asst.out=r.text;asst.pendingPlan=r.goals.length?r.goals:null}else asst.out=f[q](pid);render()}
A.ask=el=>runAsk(el.dataset.q,asst.pid);
A.savePlan=()=>{const pid=asst.pid;for(const g of asst.pendingPlan)DB.goals.push({id:uid(),playerId:pid,title:g.title,skill:g.skill,exercise:g.exercise,target:'',status:'new',notes:[],created:today(),byAssistant:true});asst.pendingPlan=null;save();toast(L('تم حفظ الأهداف. راجعها وحدد مواعيدها.','Goals saved. Review them and set dates.'));go('#/player/'+pid);ptab='plan'};
function bindAssistant(){const s=$('#asp');if(!s)return;s.onchange=e=>{asst.pid=e.target.value;asst.out='';asst.pendingPlan=null;render()};const f=$('#askf');f.onsubmit=e=>{e.preventDefault();const q=($('#askq').value||'').toLowerCase();let k=null;
 if(/اتجاه|تطور|تحسن|trend|progress|improv/.test(q))k='trends';else if(/ضعف|weak/.test(q))k='weak';else if(/اولو|أولو|priorit|focus|next/.test(q))k='prior';else if(/تمرين|تمارين|drill|exercise/.test(q))k='drills';else if(/خطة|plan/.test(q))k='plan';else if(/اشرح|وضح|explain/.test(q))k='explain';else if(/قارن|سابق|compare|previous/.test(q))k='compare';else if(/تقرير|report/.test(q))k='report';
 if(!k){asst.out=L('أستطيع: تحليل الاتجاهات، نقاط الضعف المتكررة، الأولويات، التمارين، الخطة، الشرح البسيط، مقارنة السابق والحالي، وكتابة ملخص تقرير. لا أجيب خارج بيانات اللاعب المسجلة.','I can: analyse trends, recurring weaknesses, priorities, drills, a plan, simple explanations, previous-vs-current and a report summary. I do not answer beyond the recorded player data.');render()}else runAsk(k,asst.pid)}}
'use strict';
// ---------- Reports ----------
const REPCSS=`.rep{width:794px;background:#fff;color:#1a2332;font-family:Cairo,sans-serif;font-size:13px;line-height:1.6;box-sizing:border-box;padding:0}.rep *{box-sizing:border-box}
.rep .rh{background:linear-gradient(120deg,#0b2a44,#0369a1);color:#fff;padding:22px 28px}.rep .rh h1{margin:0;font-size:22px}.rep .rh p{margin:2px 0 0;opacity:.9;font-size:12px}
.rep .rb{padding:10px 28px}.rep h2{font-size:15px;margin:6px 0;color:#0b2a44;border-bottom:2px solid #38bdf8;padding-bottom:3px}
.rep table{width:100%;border-collapse:collapse;font-size:12px}.rep th,.rep td{padding:4px 6px;border-bottom:1px solid #e5e7eb;text-align:start}.rep th{background:#f1f5f9}
.rep .pinfo{display:flex;gap:14px;align-items:center}.rep .pinfo img,.rep .pinfo .ph{width:84px;height:84px;border-radius:12px;object-fit:cover;background:#dcfce7;display:flex;align-items:center;justify-content:center;font-size:34px;color:#0369a1}
.rep .k{display:flex;gap:8px;flex-wrap:wrap}.rep .k div{flex:1;min-width:110px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:6px 10px;text-align:center}.rep .k b{font-size:20px;display:block;color:#0369a1}
.rep .bar{display:flex;align-items:center;gap:6px;margin:2px 0}.rep .bar span{width:150px;font-size:12px}.rep .bar i{flex:1;height:8px;background:#e5e7eb;border-radius:4px;display:block}.rep .bar i u{display:block;height:8px;background:#38bdf8;border-radius:4px}
.rep .note{font-size:11px;color:#64748b}.rep .two{display:flex;gap:14px}.rep .two>div{flex:1}.rep ul{margin:2px 0;padding-inline-start:18px}.rep .rf{padding:8px 28px;font-size:10px;color:#64748b;border-top:1px solid #e5e7eb}
.rep svg{max-width:100%;height:auto}.rep .grid{fill:none;stroke:#cbd5e1;stroke-width:1}.rep .rl,.rep .al{font-size:10px;fill:#334155}.rep .legend{font-size:11px;display:flex;gap:10px}.rep .legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-inline-end:4px}`;
let rep={player:'',squad:'',lang:'ar',from:'',to:'',rec:'',kind:'player'};
function withLang(l,fn){const old=DB.settings.lang;DB.settings.lang=l;try{return fn()}finally{DB.settings.lang=old}}
function bars2(items){return items.map(i=>`<div class="bar"><span>${esc(i.label)}</span><i><u style="width:${Math.max(1,Math.min(100,i.v))}%"></u></i><b>${Math.round(i.v)}%</b></div>`).join('')}
function playerReportHtml(pid){const p=P(pid);RANGE={from:rep.from||null,to:rep.to||null};try{
 const s=playerScores(pid),sw=strongWeak(pid),a=analyze(pid);const dir=lang()==='ar'?'rtl':'ltr';
 const tl=allSkills('tech'),cl=allSkills('tac'),tm=latestSkillMap(pid,'tech'),cm=latestSkillMap(pid,'tac');
 const ph=physicalProgress(pid);const latest=TESTS.map(t=>{const r=DB.tests.filter(x=>x.playerId===pid&&inR(x.date)&&x.testKey===t[0]).sort((x,y)=>x.date.localeCompare(y.date));return r.length?{t,r,l:r[r.length-1],f:r[0]}:null}).filter(Boolean);
 const ms=DB.matches.filter(m=>m.playerId===pid&&inR(m.date));const tot=k=>ms.reduce((x,m)=>x+(m.stats[k]||0),0);const pa=tot('passes_att');
 const ar=DB.att.filter(x=>x.playerId===pid&&inR(x.date));const c=st=>ar.filter(x=>x.status===st).length;
 const goals=DB.goals.filter(g=>g.playerId===pid);const period=(rep.from||rep.to)?`${rep.from?fmtD(rep.from):'…'} ${I('arrow')} ${rep.to?fmtD(rep.to):'…'}`:L('كل الفترات','All time');
 return`<div class="rep" dir="${dir}"><div class="rh"><h1>${esc(DB.settings.academy||L('أكاديمية كرة القدم','Football Academy'))}</h1><p>${L('تقرير تطور اللاعب','Player Development Report')} · ${period} · ${L('أُنشئ','Generated')} ${fmtD(today())}</p></div>
 <div class="rb"><div class="pinfo">${p.photo?`<img src="${p.photo}">`:`<div class="ph">${esc(p.name.charAt(0))}</div>`}<div><h2 style="border:0;font-size:20px;margin:0">${esc(p.name)}</h2><div>${esc((SQ(p.squadId)||{}).name||'')} ${p.ageCat?'· '+esc(p.ageCat):''} · ${age(p.dob)??'-'} ${L('سنة','y')} · ${L('المركز','Position')}: ${posName(p.pos)}${p.pos2?' / '+posName(p.pos2):''}</div><div>${L('القدم','Foot')}: ${{R:L('يمنى','Right'),L:L('يسرى','Left'),B:L('الاثنتان','Both')}[p.foot]||'-'} ${p.height?'· '+p.height+L(' سم',' cm'):''} ${p.weight?'· '+p.weight+L(' كجم',' kg'):''}</div></div></div></div>
 ${p.demo?`<div class="rb"><p class="note" style="color:#b45309">${I('warn')} ${L('هذا اللاعب بيانات تجريبية وليس أداءً حقيقياً.','Demo player: not real performance.')}</p></div>`:''}
 <div class="rb"><h2>${L('ملف الأداء الحالي','Current performance profile')}</h2><div class="k"><div><b>${pct(s.tech)}</b>${L('فني','Technical')}</div><div><b>${pct(s.tac)}</b>${L('تكتيكي','Tactical')}</div><div><b>${ph.length?((v=>(v>=0?'+':'')+Math.round(v)+'%')(avg(ph.map(x=>x.imp)))):'-'}</b>${L('تقدم بدني ذاتي','Physical self-progress')}</div><div><b>${pct(s.att)}</b>${L('الحضور','Attendance')}</div></div><p class="note">${a.n?basis(a):L('لا تقييمات في هذه الفترة.','No evaluations in this period.')}</p></div>
 <div class="rb"><h2>${L('التقييم الفني','Technical evaluation')}</h2>${Object.keys(tm).length?`<div class="two"><div>${radar(tl.map(nm),[{name:'',color:'#0369a1',data:tl.map(x=>tm[x[0]]??null)}],270)}</div><div>${bars2(tl.filter(x=>tm[x[0]]!=null).map(x=>({label:nm(x),v:tm[x[0]]})))}</div></div>`:`<p class="note">${L('لا بيانات','No data')}</p>`}</div>
 <div class="rb"><h2>${L('التقييم التكتيكي','Tactical evaluation')}</h2>${Object.keys(cm).length?bars2(cl.filter(x=>cm[x[0]]!=null).map(x=>({label:nm(x),v:cm[x[0]]}))):`<p class="note">${L('لا بيانات','No data')}</p>`}</div>
 <div class="rb"><h2>${L('نتائج الاختبارات البدنية','Physical test results')}</h2>${latest.length?`<table><tr><th>${L('الاختبار','Test')}</th><th>${L('الأول','First')}</th><th>${L('الأحدث','Latest')}</th><th>${L('التاريخ','Date')}</th></tr>${latest.map(x=>`<tr><td>${esc(L(x.t[3],x.t[4]))}</td><td>${x.f.value} ${un(x.t[5])}</td><td>${x.l.value} ${un(x.t[5])}</td><td>${fmtD(x.l.date)}</td></tr>`).join('')}</table><p class="note">${L('لا تُستخدم معايير عمرية. المقارنة بنتائج اللاعب السابقة فقط.','No age norms used. Compared only with the player\'s own earlier results.')}</p>`:`<p class="note">${L('لا اختبارات','No tests')}</p>`}</div>
 <div class="rb"><h2>${L('إحصائيات المباريات (مُدخلة يدوياً)','Match statistics (manually entered)')}</h2>${ms.length?`<table><tr><th>${L('مباريات','Matches')}</th><th>${L('دقائق','Min')}</th><th>${L('أهداف','Goals')}</th><th>${L('صناعة','Assists')}</th><th>${L('تسديدات','Shots')}</th><th>${L('دقة التمرير (محسوبة)','Pass acc. (calc.)')}</th><th>${L('تقييم المدرب','Coach rating')}</th></tr><tr><td>${ms.length}</td><td>${tot('min')}</td><td>${tot('goals')}</td><td>${tot('assists')}</td><td>${tot('shots')}</td><td>${pa?Math.round(tot('passes')/pa*100)+'%':'-'}</td><td>${avg(ms.map(m=>m.rating))==null?'-':avg(ms.map(m=>m.rating)).toFixed(1)}</td></tr></table>`:`<p class="note">${L('لا مباريات','No matches')}</p>`}</div>
 <div class="rb"><h2>${L('الحضور','Attendance')}</h2><p>${L('نسبة الحضور','Attendance')}: ${pct(s.att)} · ${L('حاضر','Present')} ${c('present')} · ${L('متأخر','Late')} ${c('late')} · ${L('غائب','Absent')} ${c('absent')} · ${L('بعذر','Excused')} ${c('excused')}</p></div>
 <div class="rb"><div class="two"><div><h2>${L('نقاط القوة','Strengths')}</h2>${sw.n>=2?`<ul>${sw.strong.map(e=>`<li>${esc(skillName(e[0]))} (${Math.round(e[1])}%)</li>`).join('')}</ul>`:'-'}</div><div><h2>${L('نقاط تحتاج تطويراً','Areas to develop')}</h2>${sw.n>=2?`<ul>${sw.weak.map(e=>`<li>${esc(skillName(e[0]))} (${Math.round(e[1])}%)</li>`).join('')}</ul>`:'-'}</div></div></div>
 <div class="rb"><h2>${L('أهداف التطوير','Development goals')}</h2>${goals.length?`<ul>${goals.map(g=>`<li>${esc(g.title)} — ${g.status==='done'?L('تحقق','done'):L('جارٍ','open')}${g.target?' · '+fmtD(g.target):''}${g.exercise?'<br><small>'+esc(g.exercise)+'</small>':''}</li>`).join('')}</ul>`:`<p class="note">${L('لا أهداف','No goals')}</p>`}</div>
 <div class="rb"><h2>${L('توصيات المدرب','Coach recommendations')}</h2><p>${esc(rep.rec||'')||`<span class="note">${L('لم تُكتب توصيات.','No recommendations written.')}</span>`}</p></div>
 <div class="rf">${L('سري: يحتوي بيانات طفل. لا يُشارك إلا مع ولي الأمر والمدربين المعنيين. الدرجات رأي المدرب وقت التقييم ولا تُستخدم لتصنيف الطفل.','Confidential: contains a child\'s data. Share only with the guardian and relevant coaches. Scores are coach opinion at the time of evaluation and must not be used to label the child.')}</div></div>`}finally{RANGE=null}}
function squadReportHtml(id){const s=SQ(id),ps=DB.players.filter(p=>p.squadId===id);const rows=ps.map(p=>({p,...playerScores(p.id)}));const dir=lang()==='ar'?'rtl':'ltr';
 const skAvg={};for(const p of ps){const m={...latestSkillMap(p.id,'tech'),...latestSkillMap(p.id,'tac')};for(const[k,v]of Object.entries(m))(skAvg[k]=skAvg[k]||[]).push(v)}
 const sa=Object.entries(skAvg).map(([k,a])=>({k,v:avg(a),n:a.length})).sort((x,y)=>y.v-x.v);
 return`<div class="rep" dir="${dir}"><div class="rh"><h1>${esc(DB.settings.academy||L('أكاديمية كرة القدم','Football Academy'))}</h1><p>${L('تقرير تقييم الفريق','Squad Evaluation Report')} · ${esc(s.name)} ${s.ageCat?'· '+esc(s.ageCat):''} · ${fmtD(today())}</p></div>
 ${s.demo?`<div class="rb"><p class="note" style="color:#b45309">${I('warn')} ${L('بيانات تجريبية','Demo data')}</p></div>`:''}
 <div class="rb"><h2>${L('ملخص','Summary')}</h2><div class="k"><div><b>${ps.length}</b>${L('لاعبون','Players')}</div><div><b>${pct(avg(rows.map(r=>r.tech)))}</b>${L('متوسط فني','Avg technical')}</div><div><b>${pct(avg(rows.map(r=>r.tac)))}</b>${L('متوسط تكتيكي','Avg tactical')}</div><div><b>${pct(avg(rows.map(r=>r.att)))}</b>${L('متوسط الحضور','Avg attendance')}</div></div></div>
 <div class="rb"><h2>${L('اللاعبون','Players')}</h2><table><tr><th>${L('الاسم','Name')}</th><th>${L('المركز','Pos')}</th><th>${L('العمر','Age')}</th><th>${L('فني','Tech')}</th><th>${L('تكتيك','Tac')}</th><th>${L('حضور','Att')}</th></tr>${rows.map(r=>`<tr><td>${esc(r.p.name)}</td><td>${posName(r.p.pos)}</td><td>${age(r.p.dob)??'-'}</td><td>${pct(r.tech)}</td><td>${pct(r.tac)}</td><td>${pct(r.att)}</td></tr>`).join('')}</table></div>
 <div class="rb"><div class="two"><div><h2>${L('أقوى مهارات الفريق','Squad strengths')}</h2>${sa.length>=2?`<ul>${sa.slice(0,3).map(x=>`<li>${esc(skillName(x.k))} ${Math.round(x.v)}% <small>(${x.n} ${L('لاعبين','players')})</small></li>`).join('')}</ul>`:'-'}</div><div><h2>${L('مهارات تحتاج عملاً جماعياً','Squad development areas')}</h2>${sa.length>=2?`<ul>${sa.slice(-3).reverse().map(x=>`<li>${esc(skillName(x.k))} ${Math.round(x.v)}% <small>(${x.n} ${L('لاعبين','players')})</small></li>`).join('')}</ul>`:'-'}</div></div><p class="note">${L('المتوسطات من آخر تقييم لكل لاعب. ليست حكماً على أي طفل.','Averages of each player\'s latest evaluation. Not a judgement of any child.')}</p></div>
 <div class="rf">${L('سري: بيانات أطفال.','Confidential: children\'s data.')}</div></div>`}
function viewReports(kind,id){if(kind){rep.kind=kind;if(kind==='player')rep.player=id;else rep.squad=id}
 const ps=myPlayers();if(!rep.player&&ps[0])rep.player=ps[0].id;if(!rep.squad&&mySquads()[0])rep.squad=mySquads()[0].id;
 const ok=rep.kind==='player'?rep.player&&canSee(rep.player):rep.squad&&mySquads().some(s=>s.id===rep.squad);
 const html=ok?withLang(rep.lang,()=>rep.kind==='player'?playerReportHtml(rep.player):squadReportHtml(rep.squad)):'';
 const m=today().slice(0,7);
 return pageHead(L('التقارير','Reports'))+`<div class="card"><div class="filters"><select id="rk">${opt('player',L('تقرير لاعب','Player report'),rep.kind)}${opt('squad',L('تقرير فريق','Squad report'),rep.kind)}</select>
 ${rep.kind==='player'?`<select id="rp">${ps.map(p=>opt(p.id,p.name,rep.player)).join('')}</select>`:`<select id="rsq">${mySquads().map(s=>opt(s.id,s.name,rep.squad)).join('')}</select>`}</div>
 ${rep.kind==='player'?`<div class="filters"><label class="fld"><span>${L('من','From')}</span><input type="date" id="rf" value="${rep.from}"></label><label class="fld"><span>${L('إلى','To')}</span><input type="date" id="rt" value="${rep.to}"></label><button class="btn ghost sm" data-act="repMonth">${L('هذا الشهر','This month')}</button><button class="btn ghost sm" data-act="repAll">${L('كل الفترات / الموسم','All time / season')}</button></div>${field(L('توصيات المدرب (تظهر في التقرير)','Coach recommendations (shown in report)'),`<textarea id="rrec" rows="3" maxlength="800">${esc(rep.rec)}</textarea>`)}`:''}
 ${ok?`<div class="row"><button class="btn" data-act="repPdf">${I('download')} ${L('تصدير التقرير في ملف PDF','Export PDF')}</button><button class="btn ghost" data-act="repPrint">${I('print')} ${L('طباعة','Print')}</button>${rep.kind==='player'?`<button class="btn ghost" data-act="exportPlayer" data-id="${rep.player}">${L('تصدير بيانات اللاعب في ملف JSON','Export player data (JSON)')}</button>`:''}</div>`:''}</div>
 <div class="repwrap"><style>${REPCSS}</style><div id="repArea">${html||emptyState(L('لا بيانات','No data'))}</div></div>`}
function bindReports(){const g=i=>$(i);if(!g('#rk'))return;g('#rk').onchange=e=>{rep.kind=e.target.value;render()};if(g('#rp'))g('#rp').onchange=e=>{rep.player=e.target.value;render()};if(g('#rsq'))g('#rsq').onchange=e=>{rep.squad=e.target.value;render()};
 if(g('#rf')){g('#rf').onchange=e=>{rep.from=e.target.value;render()};g('#rt').onchange=e=>{rep.to=e.target.value;render()};g('#rrec').onchange=e=>{rep.rec=e.target.value;render()}}}
A.repMonth=()=>{const d=new Date(),y=d.getFullYear(),m=d.getMonth();rep.from=new Date(Date.UTC(y,m,1)).toISOString().slice(0,10);rep.to=today();render()};
A.repAll=()=>{rep.from='';rep.to='';render()};
A.repPrint=()=>{document.body.classList.add('printing');setTimeout(()=>{if(window.Android&&Android.print)Android.print();else window.print();setTimeout(()=>document.body.classList.remove('printing'),1500)},100)};
A.exportPlayer=el=>{const id=el.dataset.id;const o={exportedAt:new Date().toISOString(),player:P(id)};for(const k of ['evals','tests','matches','att','goals','reviews'])o[k]=DB[k].filter(x=>x.playerId===id);downloadBlob(`player-${(P(id).name||'x').replace(/\s+/g,'_')}.json`,'application/json',JSON.stringify(o,null,1))};
// --- render DOM node to canvas via SVG foreignObject (keeps Arabic shaping) ---
async function nodeToCanvas(node,scale=2){const w=node.offsetWidth,h=node.offsetHeight;const clone=node.cloneNode(true);
 const xml=new XMLSerializer().serializeToString(clone);
 const css=`@font-face{font-family:Cairo;src:url(data:font/ttf;base64,${window.CAIRO64}) format('truetype');font-weight:200 1000}${REPCSS}`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"><style>${css}</style>${xml}</div></foreignObject></svg>`;
 const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('render failed'));i.src=url});
 const c=document.createElement('canvas');c.width=w*scale;c.height=h*scale;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);return c}
function makePdf(jpegs){ // jpegs: [{data:Uint8Array,w,h}] ; A4 pages
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};
 const n=jpegs.length;push('%PDF-1.4\n');const obj=(i,body)=>{offs[i]=len;push(`${i} 0 obj\n`);body();push('\nendobj\n')};
 obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push(`<< /Type /Pages /Count ${n} /Kids [${jpegs.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`));
 jpegs.forEach((j,i)=>{const pg=3+i*3,im=pg+1,ct=pg+2;obj(pg,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>`));
  obj(im,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.data.length} >>\nstream\n`);push(j.data);push('\nendstream')});
  const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(ct,()=>push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`))});
 const xr=len;const total=3+n*3;push(`xref\n0 ${total}\n0000000000 65535 f \n`);for(let i=1;i<total;i++)push(String(offs[i]).padStart(10,'0')+' 00000 n \n');push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
 const out=new Uint8Array(len);let p=0;for(const b of parts){out.set(b,p);p+=b.length}return out}
const bytesToB64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
A.repPdf=async()=>{const node=$('#repArea .rep');if(!node)return;toast(L('جارٍ إنشاء ملف PDF...','Building PDF...'));
 try{const W=794,PH=Math.round(W*841.89/595.28);const nodeTop=node.getBoundingClientRect().top;const blocks=[...node.children].map(c=>({t:c.getBoundingClientRect().top-nodeTop,b:c.getBoundingClientRect().bottom-nodeTop}));
  const total=node.offsetHeight;const breaks=[0];let start=0;for(let i=0;i<blocks.length;i++){if(blocks[i].b-start>PH){const cut=(i>0&&blocks[i].t>start+40)?blocks[i].t:Math.min(start+PH,blocks[i].b);breaks.push(cut);start=cut}}breaks.push(total);
  const big=await nodeToCanvas(node,2);const jp=[];
  for(let i=0;i<breaks.length-1;i++){const y0=breaks[i],hh=Math.min(PH,breaks[i+1]-y0);const c=document.createElement('canvas');c.width=W*2;c.height=PH*2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(big,0,y0*2,W*2,hh*2,0,0,W*2,hh*2);
   const d=c.toDataURL('image/jpeg',.9).split(',')[1];jp.push({data:Uint8Array.from(atob(d),ch=>ch.charCodeAt(0)),w:c.width,h:c.height})}
  const pdf=makePdf(jp);const nm0=rep.kind==='player'?(P(rep.player).name||'player'):(SQ(rep.squad).name||'squad');downloadBlob(`report-${nm0.replace(/\s+/g,'_')}-${today()}.pdf`,'application/pdf',bytesToB64(pdf),true);toast(L('تم إنشاء ملف PDF','PDF ready'))}catch(e){toast(L('تعذر إنشاء ملف PDF. استخدم زر الطباعة ثم احفظ الصفحة كملف PDF.','PDF failed. Use Print then Save as PDF.'),true)}};
A.playerCard=async el=>{const p=P(el.dataset.id),s=playerScores(p.id),sw=strongWeak(p.id);const dir=lang()==='ar'?'rtl':'ltr';
 const holder=document.createElement('div');holder.style.cssText='position:fixed;left:-9999px;top:0';holder.innerHTML=`<style>${REPCSS}</style><div class="rep" dir="${dir}" style="width:380px"><div class="rh" style="text-align:center;padding:18px"><div style="font-size:12px;opacity:.9">${esc(DB.settings.academy||'تتبع الأداء')}</div></div><div class="rb" style="text-align:center">${p.photo?`<img src="${p.photo}" style="width:110px;height:110px;border-radius:55px;object-fit:cover">`:`<div class="ph" style="width:110px;height:110px;border-radius:55px;margin:auto;background:#dcfce7;font-size:46px;display:flex;align-items:center;justify-content:center">${esc(p.name.charAt(0))}</div>`}<h2 style="border:0;font-size:20px;margin:4px 0">${esc(p.name)}</h2><div>${posName(p.pos)} · ${age(p.dob)??'-'} ${L('سنة','y')}</div>${p.demo?`<div class="note" style="color:#b45309">${L('بيانات تجريبية','DEMO DATA')}</div>`:''}</div><div class="rb"><div class="k"><div><b>${pct(s.tech)}</b>${L('فني','Tech')}</div><div><b>${pct(s.tac)}</b>${L('تكتيك','Tac')}</div><div><b>${pct(s.att)}</b>${L('حضور','Att')}</div></div></div>${sw.n>=2?`<div class="rb"><p>＋ ${sw.strong.map(e=>esc(skillName(e[0]))).join('، ')}</p><p>△ ${sw.weak.map(e=>esc(skillName(e[0]))).join('، ')}</p></div>`:''}<div class="rf">${L('رأي المدرب وقت التقييم، ليس تصنيفاً نهائياً','Coach opinion at evaluation time, not a final label')}</div></div>`;
 document.body.appendChild(holder);try{const c=await nodeToCanvas(holder.querySelector('.rep'),2);downloadBlob(`card-${p.name.replace(/\s+/g,'_')}.png`,'image/png',c.toDataURL('image/png').split(',')[1],true)}catch(e){toast(L('تعذر إنشاء الصورة','Could not create image'),true)}finally{holder.remove()}};
'use strict';
// ---------- Settings ----------
function viewSettings(){const S=DB.settings;
 return pageHead(L('الإعدادات','Settings'))+`<div class="card"><h3>${L('عام','General')}</h3>${isAdmin()?field(L('اسم الأكاديمية (يظهر في التقارير)','Academy name (shown in reports)'),`<input id="sacad" maxlength="60" value="${esc(S.academy)}">`):''}${field(L('المقياس الافتراضي للتقييم','Default rating scale'),`<select id="sscale">${[3,5,10,20,100].map(v=>opt(v,'1–'+v,S.scale)).join('')}</select>`)}
 <div class="row"><button class="btn ghost" data-act="toggleTheme">${L('تبديل المظهر','Switch theme')}</button><button class="btn" data-act="saveSettings">${L('حفظ','Save')}</button></div></div>
 <div class="card"><h3>${L('حسابي','My account')}</h3><p>${esc(ME.name)} · ${ME.role==='admin'?L('مدير','Administrator'):L('مدرب','Coach')}</p><button class="btn ghost" data-act="chPw">${L('تغيير كلمة المرور','Change password')}</button></div>
 ${isAdmin()?`<div class="card"><h3>${L('المستخدمون والصلاحيات','Users & permissions')}</h3><p class="note">${L('المدرب يرى فقط الفرق المعيّنة له. المدير فقط يدير المستخدمين والنسخ الاحتياطي والحذف الشامل.','A coach sees only squads assigned to them. Only the administrator manages users, backups and bulk deletion.')}</p>${DB.users.map(u=>`<div class="lrow"><span>${esc(u.name)} <small class="muted">@${esc(u.username)} · ${u.role==='admin'?L('مدير','admin'):L('مدرب','coach')}</small></span>${u.id!==ME.id?`<span><button class="link" data-act="resetPw" data-id="${u.id}">${L('كلمة مرور جديدة','Reset password')}</button> <button class="link dng" data-act="delUser" data-id="${u.id}">${L('حذف','Delete')}</button></span>`:''}</div>`).join('')}<button class="btn" data-act="newUser">+ ${L('مستخدم جديد','New user')}</button></div>
 <div class="card"><h3>${L('مهارات مخصصة','Custom skills')}</h3>${['tech','tac'].map(c=>(DB.customSkills[c]||[]).map(s=>`<div class="lrow"><span>${c==='tech'?L('فني','Tech'):L('تكتيكي','Tac')}: ${esc(s.ar)} ${s.en?'/ '+esc(s.en):''}</span><button class="link dng" data-act="delSkill" data-c="${c}" data-k="${s.key}">${L('حذف','Delete')}</button></div>`).join('')).join('')||`<p class="muted">${L('لا مهارات مخصصة','None')}</p>`}<button class="btn ghost" data-act="newSkill">+ ${L('مهارة','Skill')}</button></div>
 <div class="card"><h3>${L('النسخ الاحتياطي والبيانات','Backup & data')}</h3><p class="note">${L('البيانات محفوظة على هذا الجهاز فقط، لا تُرسل لأي خادم. النسخة الاحتياطية تتضمن حسابات المستخدمين (كلمات المرور مشفرة بالتجزئة) وبيانات الأطفال، فاحفظها في مكان آمن.','Data stays on this device only and is never sent to a server. A backup includes user accounts (passwords hashed) and children\'s data, so store it safely.')}</p>
 <div class="row"><button class="btn" data-act="backup">${I('download')} ${L('تصدير نسخة احتياطية','Export backup')}</button><label class="btn ghost">${L('استيراد نسخة','Import backup')}<input type="file" accept=".json,application/json" id="impf" hidden></label><button class="btn ghost" data-act="csvAll">${L('تصدير التقييمات في جدول CSV','Export evaluations CSV')}</button></div>
 <div class="row"><button class="btn ghost" data-act="loadDemo">${L('تحميل بيانات تجريبية','Load demo data')}</button><button class="btn danger" data-act="delDemo">${L('حذف التجريبية','Delete demo data')}</button><button class="btn danger" data-act="wipe">${L('حذف كل البيانات','Delete ALL data')}</button></div></div>
 <div class="card"><h3>${L('عن التطبيق وحدوده','About & limits')}</h3><ul class="ul"><li>${L('الإصدار 1.8. بيانات التقييم تأتي من المدرب فقط؛ لا توجد معايير عمرية جاهزة ولا تصنيف للموهبة.','Version 1.0. Evaluation data comes only from the coach; no ready-made age norms and no talent labelling.')}</li><li>${L('المساعد يعمل بقواعد محلية على بياناتك ولا يستخدم ذكاءً اصطناعياً خارجياً.','The assistant is rule-based and local on your data; it does not use any external AI.')}</li><li>${L('ملف PDF صورة عالية الدقة للتقرير (النص غير قابل للتحديد). للنص القابل للتحديد استخدم الطباعة ثم احفظ الصفحة كملف PDF.','The PDF export is a high-resolution image of the report (text not selectable). For selectable text use Print then Save as PDF.')}</li><li>${L('لا مزامنة بين الأجهزة: كل جهاز له بياناته. استخدم النسخ الاحتياطي للنقل.','No sync between devices: each device has its own data. Use backup to move data.')}</li><li>${L('لا توجد صور فيديو أو تحليل فيديو في هذا الإصدار.','No video or video analysis in this version.')}</li></ul></div><div class="card"><h3>${L('الخصوصية','Privacy')}</h3><ul class="ul"><li>${L('لا تتصل المنصة بأي خادم ولا تُرسل أي بيانات.','The app does not contact any server and sends no data.')}</li><li>${L('الدخول بكلمة مرور مجزأة (PBKDF2) مع قفل تلقائي بعد 10 دقائق.','Password login (PBKDF2 hashed) with auto-lock after 10 minutes.')}</li><li>${L('لا تُشفَّر البيانات المخزنة على الجهاز نفسه؛ احمِ الجهاز بقفل شاشة.','Data on the device itself is not encrypted; protect the device with a screen lock.')}</li><li>${L('في النسخة المنشورة على الويب تُحفظ البيانات داخل المتصفح الحالي فقط.','In the web version, data lives only in the current browser.')}</li></ul></div>
 <div class="card"><h3>${L('سجل الأحداث الحساسة','Sensitive event log')}</h3>${DB.log.slice(-10).reverse().map(l=>`<div class="lrow"><span>${esc(l.a)} · ${esc(l.u||'')}</span><small class="muted">${new Date(l.t).toLocaleString()}</small></div>`).join('')||`<p class="muted">-</p>`}</div>`:''}`}
A.saveSettings=()=>{if($('#sacad'))DB.settings.academy=$('#sacad').value.trim();DB.settings.scale=+$('#sscale').value;save();toast(L('تم الحفظ','Saved'));render()};
A.chPw=()=>modal(L('تغيير كلمة المرور','Change password'),field(L('الحالية','Current'),'<input type="password" name="o" required>')+field(L('الجديدة','New'),'<input type="password" name="n" required>'),async fd=>{const h=await hashPw(fd.get('o'),ME.salt);if(h.hash!==ME.hash)throw new Error(L('كلمة المرور الحالية خاطئة','Wrong current password'));if(!pwOK(fd.get('n')))throw new Error(L('كلمة مرور ضعيفة (8+ أحرف مع حرف ورقم)','Weak password (8+ chars with letter and digit)'));const n=await hashPw(fd.get('n'));ME.salt=n.salt;ME.hash=n.hash;save();toast(L('تم التغيير','Changed'))});
A.newUser=()=>modal(L('مستخدم جديد','New user'),field(L('الاسم','Name'),'<input name="name" required>')+field(L('اسم المستخدم','Username'),'<input name="u" required>')+field(L('كلمة المرور المؤقتة','Temporary password'),'<input name="p" type="text" required>')+field(L('الدور','Role'),`<select name="r">${opt('coach',L('مدرب','Coach'))}${opt('admin',L('مدير','Administrator'))}</select>`),async fd=>{if(!fd.get('name').trim()||!fd.get('u').trim())throw new Error(L('أكمل الحقول','Fill all fields'));if(!pwOK(fd.get('p')))throw new Error(L('كلمة مرور ضعيفة','Weak password'));await createUser(fd.get('name'),fd.get('u'),fd.get('p'),fd.get('r'));render()});
A.resetPw=el=>{const u=DB.users.find(x=>x.id===el.dataset.id);modal(L('كلمة مرور جديدة لـ ','New password for ')+esc(u.name),field(L('كلمة المرور','Password'),'<input name="p" type="text" required>'),async fd=>{if(!pwOK(fd.get('p')))throw new Error(L('كلمة مرور ضعيفة','Weak password'));const h=await hashPw(fd.get('p'));u.salt=h.salt;u.hash=h.hash;save();toast(L('تم','Done'))})};
A.delUser=el=>confirmDlg(L('حذف المستخدم؟','Delete user?'),()=>{DB.users=DB.users.filter(u=>u.id!==el.dataset.id);DB.squads.forEach(s=>s.coachIds=(s.coachIds||[]).filter(i=>i!==el.dataset.id));save();render()});
A.newSkill=()=>modal(L('مهارة مخصصة','Custom skill'),field(L('النوع','Type'),`<select name="c">${opt('tech',L('فني','Technical'))}${opt('tac',L('تكتيكي','Tactical'))}</select>`)+field(L('الاسم بالعربية *','Arabic name *'),'<input name="ar" required maxlength="40">')+field(L('الاسم بالإنجليزية','English name'),'<input name="en" maxlength="40">'),fd=>{if(!fd.get('ar').trim())throw new Error(L('الاسم مطلوب','Name required'));DB.customSkills[fd.get('c')].push({key:'c_'+uid(),ar:fd.get('ar').trim(),en:fd.get('en').trim()});save();render()});
A.delSkill=el=>confirmDlg(L('حذف المهارة؟ تبقى درجاتها القديمة محفوظة لكنها لن تظهر.','Delete skill? Old scores stay stored but will not display.'),()=>{DB.customSkills[el.dataset.c]=DB.customSkills[el.dataset.c].filter(s=>s.key!==el.dataset.k);save();render()});
A.backup=()=>{DB.log.push({t:Date.now(),a:'export-backup',u:ME.username});save();downloadBlob(`fpt-backup-${today()}.json`,'application/json',JSON.stringify(DB))};
A.csvAll=()=>{const rows=[['Player','Date','Type','Position','Scale','Skill','Score','Percent']];for(const e of DB.evals.filter(e=>canSee(e.playerId)))for(const[k,v]of Object.entries(e.scores))rows.push([(P(e.playerId)||{}).name,e.date,e.type,e.posKey||'',e.scale,skillName(k),v,Math.round(norm(v,e.scale))]);downloadBlob(`evaluations-${today()}.csv`,'text/csv','\ufeff'+toCsv(rows))};
$('body').addEventListener('change',e=>{if(e.target.id==='impf'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||d.v!==1||!Array.isArray(d.players)||!Array.isArray(d.users))throw 0;confirmDlg(L('سيتم استبدال كل البيانات الحالية بالنسخة المستوردة. متابعة؟','This replaces ALL current data with the imported backup. Continue?'),()=>{DB=Object.assign(emptyDB(),d);save();logout();toast(L('تم الاستيراد. سجّل الدخول من جديد.','Imported. Please sign in again.'))})}catch(er){toast(L('ملف غير صالح','Invalid backup file'),true)}};r.readAsText(e.target.files[0])}});
A.wipe=()=>modal(L('حذف كل البيانات','Delete ALL data'),`<p>${L('سيُحذف كل شيء بما فيه الحسابات ولا يمكن التراجع. اكتب DELETE للتأكيد.','Everything including accounts will be deleted, irreversibly. Type DELETE to confirm.')}</p><input name="c" autocomplete="off">`,fd=>{if(fd.get('c')!=='DELETE')throw new Error(L('لم يتم التأكيد','Not confirmed'));localStorage.removeItem(KEY);DB=emptyDB();ME=null;sessionStorage.clear();render()});
// ---------- Demo data (fictional, labelled, deletable) ----------
A.loadDemo=()=>{if(DB.players.some(p=>p.demo))return toast(L('البيانات التجريبية محمّلة','Demo data already loaded'),true);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const ri=(a,b)=>Math.floor(a+rnd()*(b-a+1));
 const sqs=[{id:uid(),name:L('فريق تجريبي أ','Demo squad A'),ageCat:'U10',coachIds:[ME.id],demo:true},{id:uid(),name:L('فريق تجريبي ب','Demo squad B'),ageCat:'U12',coachIds:[ME.id],demo:true}];DB.squads.push(...sqs);
 const posKeys=['gk','cb','fb','dm','cm','am','w','st'];const dates=[0,1,2,3].map(i=>{const d=new Date();d.setDate(d.getDate()-(100-i*30));return d.toISOString().slice(0,10)});
 for(let i=0;i<8;i++){const sq=sqs[i%2];const by=new Date().getFullYear()-(i%2?12:10);const p={id:uid(),name:L(`لاعب تجريبي ${i+1}`,`Demo Player ${i+1}`),dob:`${by}-0${1+i%9}-1${i%9}`,squadId:sq.id,ageCat:sq.ageCat,pos:posKeys[i],pos2:'',foot:i%3===0?'L':'R',reg:dates[0],height:null,weight:null,notes:L('بيانات تجريبية مولّدة عشوائياً.','Randomly generated demo data.'),consent:true,photo:null,demo:true,created:Date.now()};DB.players.push(p);
  const base=ri(4,7);dates.forEach((d,di)=>{const mk=list=>{const s={};list.forEach(k=>{if(rnd()>.08)s[k[0]]=Math.max(1,Math.min(10,base+ri(-2,2)+di*0.5|0))});return s};
   DB.evals.push({id:uid(),playerId:p.id,type:'tech',date:d,scale:10,scores:mk(TECH),comment:'',strengths:'',improve:'',demo:true,created:Date.now()});DB.evals.push({id:uid(),playerId:p.id,type:'tac',date:d,scale:10,scores:mk(TAC),comment:'',strengths:'',improve:'',demo:true,created:Date.now()});
   DB.tests.push({id:uid(),playerId:p.id,testKey:'s20',date:d,value:+(4.4-di*0.05+rnd()*0.3).toFixed(2),demo:true},{id:uid(),playerId:p.id,testKey:'broad',date:d,value:150+di*3+ri(0,10),demo:true},{id:uid(),playerId:p.id,testKey:'plank',date:d,value:40+di*5+ri(0,15),demo:true})});
  const pos=POS.find(x=>x[0]===p.pos);const sc={};pos[3].forEach(c=>sc[c[0]]=ri(3,9));DB.evals.push({id:uid(),playerId:p.id,type:'pos',posKey:p.pos,date:dates[3],scale:10,scores:sc,comment:'',demo:true,created:Date.now()});
  for(let m=0;m<3;m++){const d=new Date();d.setDate(d.getDate()-m*14-3);const pa=ri(10,30);DB.matches.push({id:uid(),playerId:p.id,date:d.toISOString().slice(0,10),opp:L('فريق تجريبي','Demo opponent'),stats:{min:ri(20,60),goals:ri(0,2),assists:ri(0,1),shots:ri(0,4),passes_att:pa,passes:ri(Math.floor(pa/2),pa)},custom:{},rating:ri(5,9),notes:'',source:'manual',demo:true})}
  for(let s=0;s<12;s++){const d=new Date();d.setDate(d.getDate()-s*3-1);DB.att.push({id:uid(),playerId:p.id,date:d.toISOString().slice(0,10),kind:'training',status:rnd()<.78?'present':rnd()<.5?'late':'absent',participation:ri(2,5),rpe:ri(4,8),duration:75,note:'',demo:true})}
  DB.goals.push({id:uid(),playerId:p.id,title:L('تحسين التمرير القصير','Improve short passing'),skill:'short_pass',exercise:drillOf('short_pass'),target:'',status:'prog',notes:[],created:today(),demo:true})}
 save();toast(L('تم تحميل بيانات تجريبية مُعلَّمة','Labelled demo data loaded'));render()};
// ---------- Router & boot ----------
function parseRoute(){const h=(location.hash||'#/dash').slice(2).split('/');route=h.length&&h[0]?h:['dash']}
function render(){const app=$('#app');document.documentElement.lang=lang();document.documentElement.dir=lang()==='ar'?'rtl':'ltr';document.body.className=(DB.settings.theme==='light'?'light':'')+(document.body.classList.contains('printing')?' printing':'');
 if(!ME){app.innerHTML=viewAuth();bindAuth();return}
 parseRoute();const r=route[0];let body;
 try{body=({dash:viewDash,players:viewPlayers,player:()=>viewPlayer(route[1]),squads:viewSquads,squad:()=>viewSquad(route[1]),att:viewAtt,compare:viewCompare,tests:viewTests,assistant:()=>viewAssistant(route[1]),reports:()=>viewReports(route[1],route[2]),learn:viewLearn,settings:viewSettings}[r]||viewDash)()}catch(e){console.error(e);body=`<div class="card"><p>${L('حدث خطأ في العرض','Render error')}: ${esc(e.message)}</p></div>`}
 const sy=window.scrollY;app.innerHTML=shell(body);
 const fq=$('#fq');if(fq){fq.oninput=e=>{filters.q=e.target.value;const pos=e.target.selectionStart;render();const n=$('#fq');n.focus();n.setSelectionRange(pos,pos)};$('#fs').onchange=e=>{filters.squad=e.target.value;render()};$('#fp').onchange=e=>{filters.pos=e.target.value;render()}}
 bindAtt();bindCompare();bindAssistant();bindReports();
 const pa=$('#pa'),pb=$('#pb');if(pa){const upd=()=>{const A1=DB.evals.find(e=>e.id===pa.value),B1=DB.evals.find(e=>e.id===pb.value);$('#periodCmp').innerHTML=periodCmpHtml(A1,B1)};pa.onchange=upd;pb.onchange=upd;upd()}
 window.scrollTo(0,sy)}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el&&A[el.dataset.act]){e.preventDefault();A[el.dataset.act](el)}});
window.addEventListener('hashchange',()=>{if(route[0]==='player'||true){}render();window.scrollTo(0,0)});
function boot(){loadDB();const st=document.createElement('style');st.textContent=`@font-face{font-family:Cairo;src:url(data:font/ttf;base64,${window.CAIRO64}) format('truetype');font-weight:200 1000}`;document.head.appendChild(st);
 const id=sessionStorage.getItem('me');ME=id?DB.users.find(u=>u.id===id)||null:null;lastAct=Date.now();render()}
window.addEventListener('DOMContentLoaded',boot);
