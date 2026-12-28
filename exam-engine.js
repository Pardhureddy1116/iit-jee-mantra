/* IIT-JEE MANTRA CBT EXAM ENGINE — JEE Main 2027 pattern.
   Original MANTRA practice questions only; not an official NTA interface or PYQ set. */
(function(){
'use strict';
var subjects=['Physics','Chemistry','Mathematics'];
var extraMCQ=[
{id:46,subject:'Physics',chapter:'Current Electricity',difficulty:'Easy',q:'Two resistors of 6 Ω and 3 Ω are connected in parallel. Their equivalent resistance is:',o:['9 Ω','3 Ω','2 Ω','1.5 Ω'],a:2,e:'For parallel resistors, 1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.'},
{id:47,subject:'Physics',chapter:'Work, Power and Energy',difficulty:'Easy',q:'A force of 10 N acts along the direction of displacement of 4 m. The work done is:',o:['2.5 J','14 J','40 J','400 J'],a:2,e:'W = Fs cos 0° = 10 × 4 = 40 J.'},
{id:48,subject:'Physics',chapter:'Simple Harmonic Motion',difficulty:'Medium',q:'For a particle executing SHM, the magnitude of acceleration is maximum at:',o:['Mean position','Extreme positions','One-fourth amplitude','Every point equally'],a:1,e:'In SHM, a = −ω²x. Its magnitude is maximum when |x| = A, at the extremes.'},
{id:49,subject:'Physics',chapter:'Ray Optics',difficulty:'Medium',q:'An object is placed at 2f in front of a thin convex lens. The image is formed:',o:['At f, diminished','At 2f, same size','At infinity','Between f and 2f, enlarged'],a:1,e:'For an object at 2f, a convex lens forms a real, inverted image at 2f of the same size.'},
{id:50,subject:'Physics',chapter:'Thermodynamics',difficulty:'Easy',q:'For an ideal gas undergoing an isothermal process, the change in internal energy is:',o:['Positive','Negative','Zero','Equal to the work done'],a:2,e:'For an ideal gas, internal energy depends only on temperature. In an isothermal process ΔT = 0, so ΔU = 0.'},
{id:51,subject:'Chemistry',chapter:'Atomic Structure',difficulty:'Easy',q:'The maximum number of electrons that can be accommodated in the shell with principal quantum number n = 3 is:',o:['8','18','9','32'],a:1,e:'The maximum number of electrons in a shell is 2n² = 2 × 3² = 18.'},
{id:52,subject:'Chemistry',chapter:'Chemical Equilibrium',difficulty:'Medium',q:'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), increasing pressure at constant temperature shifts equilibrium:',o:['To the left','To the right','No change','First left, then right'],a:1,e:'The product side has fewer moles of gas (2 versus 4), so increased pressure favours NH₃ formation.'},
{id:53,subject:'Chemistry',chapter:'Periodic Properties',difficulty:'Easy',q:'Across a period from left to right, the general trend in atomic radius is:',o:['Increases','Decreases','Remains constant','First decreases then always increases'],a:1,e:'Effective nuclear charge generally increases across a period, pulling electrons closer and decreasing atomic radius.'},
{id:54,subject:'Chemistry',chapter:'Solutions',difficulty:'Medium',q:'Which concentration term is independent of temperature?',o:['Molarity','Normality','Molality','Volume percentage'],a:2,e:'Molality is moles of solute per kilogram of solvent; mass does not change with temperature.'},
{id:55,subject:'Chemistry',chapter:'Organic Chemistry',difficulty:'Easy',q:'The functional group present in ethanal is:',o:['Alcohol','Aldehyde','Ketone','Carboxylic acid'],a:1,e:'Ethanal (CH₃CHO) contains the terminal –CHO aldehyde group.'},
{id:56,subject:'Mathematics',chapter:'Limits',difficulty:'Easy',q:'The value of lim(x→0) (sin 3x)/x is:',o:['0','1','3','1/3'],a:2,e:'Write the expression as 3 × [sin(3x)/(3x)]. The standard limit is 1, giving 3.'},
{id:57,subject:'Mathematics',chapter:'Matrices',difficulty:'Easy',q:'The determinant of the matrix [[2, 1], [3, 4]] is:',o:['5','8','11','−5'],a:0,e:'For a 2×2 matrix, determinant = ad − bc = 2×4 − 1×3 = 5.'},
{id:58,subject:'Mathematics',chapter:'Trigonometry',difficulty:'Easy',q:'If sin θ = 3/5 and θ is acute, then cos θ equals:',o:['2/5','3/4','4/5','5/4'],a:2,e:'Using sin²θ + cos²θ = 1, cos θ = √(1 − 9/25) = 4/5 for an acute angle.'},
{id:59,subject:'Mathematics',chapter:'Coordinate Geometry',difficulty:'Easy',q:'The distance between the points (1, 2) and (4, 6) is:',o:['3','4','5','6'],a:2,e:'Distance = √[(4−1)² + (6−2)²] = √(9+16) = 5.'},
{id:60,subject:'Mathematics',chapter:'Permutations and Combinations',difficulty:'Easy',q:'The number of ways to arrange 4 distinct books in a row is:',o:['12','16','24','4'],a:2,e:'The number of arrangements is 4! = 4×3×2×1 = 24.'}
];
var numeric=[
{id:61,subject:'Physics',chapter:'Laws of Motion',difficulty:'Easy',type:'numeric',q:'A 2 kg body has an acceleration of 3 m s⁻². Find the magnitude of the net force in newtons.',answer:6,e:'Newton’s second law gives F = ma = 2 × 3 = 6 N.'},
{id:62,subject:'Physics',chapter:'Current Electricity',difficulty:'Easy',type:'numeric',q:'Two resistors of 2 Ω and 3 Ω are connected in series. Find the equivalent resistance in Ω.',answer:5,e:'For series connection, equivalent resistance is the sum: 2 + 3 = 5 Ω.'},
{id:63,subject:'Physics',chapter:'Work, Power and Energy',difficulty:'Easy',type:'numeric',q:'A constant force of 10 N moves an object by 4 m in the direction of the force. Find the work done in joules.',answer:40,e:'W = Fs = 10 × 4 = 40 J.'},
{id:64,subject:'Physics',chapter:'Waves',difficulty:'Easy',type:'numeric',q:'A wave has frequency 20 Hz and wavelength 0.5 m. Find its speed in m s⁻¹.',answer:10,e:'Wave speed v = fλ = 20 × 0.5 = 10 m s⁻¹.'},
{id:65,subject:'Physics',chapter:'Electrostatics',difficulty:'Medium',type:'numeric',q:'Two charges of 2 μC and 5 μC are separated by 0.3 m in vacuum. Using k = 9 × 10⁹ N m² C⁻², find the magnitude of force in newtons.',answer:1,e:'F = kq₁q₂/r² = (9×10⁹)(2×10⁻⁶)(5×10⁻⁶)/(0.3)² = 1 N.'},
{id:66,subject:'Chemistry',chapter:'Chemical Bonding',difficulty:'Easy',type:'numeric',q:'What is the oxidation number of manganese in KMnO₄?',answer:7,e:'Let the oxidation number be x. +1 + x + 4(−2) = 0, hence x = +7.'},
{id:67,subject:'Chemistry',chapter:'Ionic Equilibrium',difficulty:'Easy',type:'numeric',q:'Find the pH of a 1 × 10⁻³ M strong monoprotic acid solution at 25 °C.',answer:3,e:'For a strong monoprotic acid, [H⁺] = 10⁻³ M. pH = −log[H⁺] = 3.'},
{id:68,subject:'Chemistry',chapter:'Chemical Kinetics',difficulty:'Medium',type:'numeric',q:'For a first-order reaction, k = 0.693 s⁻¹. Find its half-life in seconds (nearest integer).',answer:1,e:'t½ = 0.693/k = 0.693/0.693 = 1 s.'},
{id:69,subject:'Chemistry',chapter:'Mole Concept',difficulty:'Easy',type:'numeric',q:'How many moles are present in 18 g of water? (Molar mass = 18 g mol⁻¹)',answer:1,e:'Number of moles n = mass/molar mass = 18/18 = 1 mol.'},
{id:70,subject:'Chemistry',chapter:'Coordination Compounds',difficulty:'Easy',type:'numeric',q:'What is the coordination number of cobalt in [Co(NH₃)₆]³⁺?',answer:6,e:'Each NH₃ ligand is monodentate. Six NH₃ ligands give coordination number 6.'},
{id:71,subject:'Mathematics',chapter:'Quadratic Equations',difficulty:'Easy',type:'numeric',q:'Find the sum of the roots of x² − 5x + 6 = 0.',answer:5,e:'For ax² + bx + c = 0, sum of roots = −b/a = 5.'},
{id:72,subject:'Mathematics',chapter:'Sequence and Series',difficulty:'Easy',type:'numeric',q:'An arithmetic progression has first term 3 and common difference 4. Find its 10th term.',answer:39,e:'a₁₀ = a + 9d = 3 + 9×4 = 39.'},
{id:73,subject:'Mathematics',chapter:'Permutations and Combinations',difficulty:'Easy',type:'numeric',q:'Evaluate ⁵C₂.',answer:10,e:'⁵C₂ = 5!/(2!3!) = (5×4)/2 = 10.'},
{id:74,subject:'Mathematics',chapter:'Differentiation',difficulty:'Easy',type:'numeric',q:'If f(x) = x³, find f′(2).',answer:12,e:'f′(x) = 3x², so f′(2) = 3×4 = 12.'},
{id:75,subject:'Mathematics',chapter:'Probability',difficulty:'Easy',type:'numeric',q:'Two fair dice are thrown. How many ordered outcomes have a sum of 7?',answer:6,e:'The ordered pairs are (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1): six outcomes.'}
];
var examBank=(typeof mainMockBank!=='undefined'?mainMockBank.slice():[]).concat(extraMCQ,numeric);
var session=null,timerHandle=null;
var KEY='iitJeMantraCBTSessionV1';
var $=function(id){return document.getElementById(id);};
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function shuffle(a){var x=a.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=x[i];x[i]=x[j];x[j]=t;}return x;}
function buildPaper(mode){
 var pool=mode==='full'?examBank.slice():mode==='sampler'?shuffle(examBank).slice(0,15):examBank.filter(function(q){return q.subject===mode;});
 if(mode==='full'||subjects.indexOf(mode)>=0){
  var ordered=[];
  subjects.forEach(function(sub){var group=pool.filter(function(q){return q.subject===sub;});var mcq=group.filter(function(q){return q.type!=='numeric';});var num=group.filter(function(q){return q.type==='numeric';});ordered=ordered.concat(mcq,num);});
  return ordered;
 }
 return pool;
}
function questionStatus(q,i){
 var ans=session.answers[String(q.id)],review=!!session.review[String(q.id)],visited=!!session.visited[String(q.id)];
 if(review&&ans!==undefined&&ans!=='')return 'answered-review';
 if(review)return 'review';
 if(ans!==undefined&&ans!=='')return 'answered';
 if(visited)return 'not-answered';
 return 'not-visited';
}
function saveSession(){try{localStorage.setItem(KEY,JSON.stringify(session));}catch(e){}}
function startExam(mode){
 if(session&&!session.submitted&&!confirm('Start a new test? Your saved active test will be replaced.'))return;
 var qs=buildPaper(mode);
 if(!qs.length){alert('This test set is not available yet.');return;}
 var duration=mode==='full'?180*60:mode==='sampler'?30*60:60*60;
 session={mode:mode,questions:qs.map(function(q){return q.id;}),answers:{},review:{},visited:{},index:0,startedAt:Date.now(),endAt:Date.now()+duration*1000,submitted:false};
 saveSession();$('mantraExamSetup').classList.add('hidden');$('mantraExamResult').classList.remove('active');$('mantraExamWorkspace').classList.add('active');
 renderExam();startClock();$('mantraExamWorkspace').scrollIntoView({behavior:'smooth',block:'start'});
}
function resumeExam(){
 try{var raw=localStorage.getItem(KEY);if(!raw)return;var saved=JSON.parse(raw);if(!saved||saved.submitted||!Array.isArray(saved.questions))return;session=saved;
  var valid=session.questions.every(function(id){return examBank.some(function(q){return q.id===id;});});if(!valid){session=null;localStorage.removeItem(KEY);return;}
  $('mantraExamSetup').classList.add('hidden');$('mantraExamWorkspace').classList.add('active');renderExam();startClock();
 }catch(e){session=null;}
}
function getCurrent(){return examBank.find(function(q){return q.id===session.questions[session.index];});}
function activeQuestions(){return session.questions.map(function(id){return examBank.find(function(q){return q.id===id;});}).filter(Boolean);}
function currentSection(){var q=getCurrent();return q&&q.type==='numeric'?'B':'A';}
function setExamSection(which){
 var q=getCurrent();var list=activeQuestions();var found=list.findIndex(function(x){return x.subject===q.subject&&(which==='B'?x.type==='numeric':x.type!=='numeric');});
 if(found>=0){session.index=found;saveSession();renderExam();}
}
function renderExam(){
 if(!session)return;
 var q=getCurrent();if(!q)return;
 session.visited[String(q.id)]=true;saveSession();
 var modeName=session.mode==='full'?'Full-length mock':session.mode==='sampler'?'15-question sampler':session.mode+' subject test';
 $('mantraExamName').textContent='JEE Main 2027 · '+modeName;
 $('mantraExamCounter').textContent='Question '+(session.index+1)+' of '+session.questions.length;
 $('mantraExamSubject').textContent=q.subject;
 $('mantraExamSection').textContent='Section '+currentSection()+' · '+(q.type==='numeric'?'Numerical value':'Single-correct MCQ');
 $('mantraExamQuestion').innerHTML='<div class="me-question-meta">'+esc(q.subject)+' · '+esc(q.chapter)+' · '+(q.type==='numeric'?'SECTION B':'SECTION A')+'</div><h3>'+esc(q.q)+'</h3>'+(q.type==='numeric'?'<label class="me-numeric-label" for="meNumericAnswer">Enter numerical answer (nearest integer)</label><input id="meNumericAnswer" class="me-numeric-input" inputmode="decimal" type="number" step="1" value="'+(session.answers[String(q.id)]==null?'':esc(session.answers[String(q.id)]))+'" oninput="mantraExamSetNumeric(this.value)" placeholder="Enter your answer">':'<div class="me-options">'+q.o.map(function(v,i){return '<button type="button" class="me-option '+(session.answers[String(q.id)]===i?'selected':'')+'" onclick="mantraExamChoose('+i+')"><span class="me-option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(v)+'</span></button>';}).join('')+'</div>');
 $('mantraExamSectionA').classList.toggle('active',currentSection()==='A');$('mantraExamSectionB').classList.toggle('active',currentSection()==='B');
 document.querySelectorAll('.me-subject-btn').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-subject')===q.subject);});
 $('mantraExamSave').textContent='Save & Next';$('mantraExamMark').textContent='Mark for Review & Next';
 renderPalette();updateExamSummary();
}
function renderPalette(){
 var host=$('mantraExamPalette');if(!host)return;var list=activeQuestions();
 host.innerHTML=list.map(function(q,i){var st=questionStatus(q,i);return '<button type="button" class="me-palette-q '+st+(i===session.index?' current':'')+'" onclick="mantraExamGo('+i+')" aria-label="Question '+(i+1)+': '+st+'">'+(i+1)+'</button>';}).join('');
}
function updateExamSummary(){
 var list=activeQuestions(),n={answered:0,review:0,notAnswered:0,notVisited:0};
 list.forEach(function(q,i){var st=questionStatus(q,i);if(st==='answered'||st==='answered-review')n.answered++;if(st==='review'||st==='answered-review')n.review++;if(st==='not-answered')n.notAnswered++;if(st==='not-visited')n.notVisited++;});
 $('meAnswered').textContent=n.answered;$('meReview').textContent=n.review;$('meNotAnswered').textContent=n.notAnswered;$('meNotVisited').textContent=n.notVisited;
}
function mantraExamChoose(i){if(!session||session.submitted)return;var q=getCurrent();session.answers[String(q.id)]=i;saveSession();renderExam();}
function mantraExamSetNumeric(v){if(!session||session.submitted)return;var q=getCurrent();if(v===''){delete session.answers[String(q.id)];}else{var n=Number(v);if(Number.isFinite(n))session.answers[String(q.id)]=n;}saveSession();renderPalette();updateExamSummary();}
function mantraExamGo(i){if(!session||i<0||i>=session.questions.length)return;session.index=i;renderExam();}
function mantraExamNext(){if(!session)return;if(session.index<session.questions.length-1)session.index++;renderExam();}
function mantraExamPrev(){if(!session)return;if(session.index>0)session.index--;renderExam();}
function mantraExamSaveNext(){if(!session)return;session.review[String(getCurrent().id)]=false;saveSession();mantraExamNext();}
function mantraExamMarkNext(){if(!session)return;session.review[String(getCurrent().id)]=true;saveSession();mantraExamNext();}
function mantraExamClear(){if(!session)return;delete session.answers[String(getCurrent().id)];session.review[String(getCurrent().id)]=false;saveSession();renderExam();}
function mantraExamSubmit(auto){
 if(!session||session.submitted)return;
 if(!auto&&!confirm('Submit this test? Your answers will be locked and the result will be calculated.'))return;
 session.submitted=true;saveSession();clearInterval(timerHandle);
 var list=activeQuestions(),stats={Physics:{c:0,w:0,u:0,score:0},Chemistry:{c:0,w:0,u:0,score:0},Mathematics:{c:0,w:0,u:0,score:0}};
 var correct=0,wrong=0,unanswered=0,score=0,details=[];
 list.forEach(function(q,i){
  var a=session.answers[String(q.id)],has=a!==undefined&&a!=='',ok=has&&(q.type==='numeric'?Number(a)===Number(q.answer):a===q.a),st=stats[q.subject];
  if(!has){unanswered++;st.u++;}else if(ok){correct++;score+=4;st.c++;st.score+=4;}else{wrong++;score-=1;st.w++;st.score-=1;}
  details.push({q:q,answer:a,correct:!!ok,index:i});
 });
 var max=list.length*4,accuracy=correct+wrong?Math.round(correct/(correct+wrong)*100):0;
 var attempt={date:new Date().toISOString(),exam:'JEE Main 2027 CBT Mock',mode:session.mode==='full'?'Full-length CBT mock':session.mode==='sampler'?'15-question sampler':session.mode+' subject test',total:list.length,correct:correct,wrong:wrong,unanswered:unanswered,score:score,max:max,accuracy:accuracy,subjects:stats,responses:details.map(function(x){return{id:x.q.id,subject:x.q.subject,chapter:x.q.chapter,correct:x.correct};})};
 try{var old=JSON.parse(localStorage.getItem('iitJeMantraAttempts')||'[]');if(!Array.isArray(old))old=[];old.push(attempt);localStorage.setItem('iitJeMantraAttempts',JSON.stringify(old.slice(-100)));if(typeof updateProfileStats==='function')updateProfileStats();if(typeof refreshSmartDashboard==='function')refreshSmartDashboard();}catch(e){}
 $('mantraExamWorkspace').classList.remove('active');$('mantraExamSetup').classList.remove('hidden');$('mantraExamResult').classList.add('active');
 $('mantraExamResult').innerHTML='<div class="me-result-head"><span class="test-chip">TEST SUBMITTED'+(auto?' · TIME EXPIRED':'')+'</span><h2>'+score+' / '+max+'</h2><p>JEE Main marking: +4 correct · −1 incorrect · 0 unanswered</p></div><div class="me-result-metrics"><div><b>'+correct+'</b><span>Correct</span></div><div><b>'+wrong+'</b><span>Incorrect</span></div><div><b>'+unanswered+'</b><span>Unanswered</span></div><div><b>'+accuracy+'%</b><span>Accuracy</span></div></div><h3>Subject-wise performance</h3><div class="me-subject-results">'+subjects.map(function(s){return '<div><b>'+s+'</b><strong>'+stats[s].score+' / '+(list.filter(function(q){return q.subject===s;}).length*4)+'</strong><small>'+stats[s].c+' correct · '+stats[s].w+' incorrect · '+stats[s].u+' unattempted</small></div>';}).join('')+'</div><h3>Answer review & solutions</h3><div class="me-review-list">'+details.map(function(x){var q=x.q;return '<article><h4>Q'+(x.index+1)+' · '+esc(q.subject)+' · '+(x.correct?'Correct':x.answer===undefined?'Unanswered':'Incorrect')+'</h4><p><b>'+esc(q.q)+'</b></p><p>Your answer: '+(x.answer===undefined?'Not answered':q.type==='numeric'?esc(x.answer):esc(q.o[x.answer]))+'</p><p>Correct answer: <b>'+(q.type==='numeric'?esc(q.answer):esc(q.o[q.a]))+'</b></p><p><b>Explanation:</b> '+esc(q.e)+'</p></article>';}).join('')+'</div><button class="btn" type="button" onclick="mantraExamRestart()">Take another test</button>';
 $('mantraExamResult').scrollIntoView({behavior:'smooth',block:'start'});
 try{localStorage.removeItem(KEY);}catch(e){}
}
function mantraExamRestart(){session=null;$('mantraExamResult').classList.remove('active');$('mantraExamSetup').classList.remove('hidden');$('mantraExamWorkspace').classList.remove('active');}
function startClock(){
 clearInterval(timerHandle);
 function tick(){
  if(!session||session.submitted)return;
  var left=Math.max(0,Math.ceil((session.endAt-Date.now())/1000)),m=Math.floor(left/60),s=left%60;
  $('mantraExamTimer').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  $('mantraExamTimer').classList.toggle('urgent',left<=300);
  if(left<=0){clearInterval(timerHandle);mantraExamSubmit(true);}
 }
 tick();timerHandle=setInterval(tick,1000);
}
function showExamTab(tab){
 var q=getCurrent();if(!q)return;
 var list=activeQuestions(),idx=list.findIndex(function(x){return x.subject===q.subject&&(tab==='A'?x.type!=='numeric':x.type==='numeric');});
 if(idx>=0){session.index=idx;renderExam();}
}
function setExamSubject(sub){
 if(!session)return;var q=getCurrent(),section=q.type==='numeric'?'B':'A',list=activeQuestions();
 var idx=list.findIndex(function(x){return x.subject===sub&&(section==='B'?x.type==='numeric':x.type!=='numeric');});
 if(idx<0)idx=list.findIndex(function(x){return x.subject===sub;});
 if(idx>=0){session.index=idx;renderExam();}
}
window.startMantraExam=startExam;
window.resumeMantraExam=resumeExam;
window.mantraExamChoose=mantraExamChoose;
window.mantraExamSetNumeric=mantraExamSetNumeric;
window.mantraExamGo=mantraExamGo;
window.mantraExamNext=mantraExamNext;
window.mantraExamPrev=mantraExamPrev;
window.mantraExamSaveNext=mantraExamSaveNext;
window.mantraExamMarkNext=mantraExamMarkNext;
window.mantraExamClear=mantraExamClear;
window.mantraExamSubmit=mantraExamSubmit;
window.mantraExamRestart=mantraExamRestart;
window.mantraExamShowTab=showExamTab;
window.mantraExamSetSubject=setExamSubject;
window.addEventListener('load',function(){
 var full=examBank.filter(function(q){return q.type!=='numeric';}).length;
 var numericCount=examBank.filter(function(q){return q.type==='numeric';}).length;
 var counts={};subjects.forEach(function(s){counts[s]=examBank.filter(function(q){return q.subject===s;}).length;});
 if($('meBankInfo'))$('meBankInfo').textContent='Available now: '+examBank.length+' original questions · '+full+' MCQs · '+numericCount+' numerical questions. Each full mock uses 25 questions per subject.';
 try{var raw=localStorage.getItem(KEY);if(raw){var saved=JSON.parse(raw);if(saved&&!saved.submitted&&Array.isArray(saved.questions)){$('meResumeCard').classList.remove('hidden');$('meResumeText').textContent='A saved '+(saved.mode==='full'?'full-length':saved.mode==='sampler'?'sampler':saved.mode+' subject')+' test is available. Your answers and timer were saved on this device.';}}}catch(e){}
});
})();
