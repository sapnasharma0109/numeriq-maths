// Original diagrams and curriculum-informed practice, not official SCSA material.
const svg=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" role="img" aria-label="Mathematical diagram">${body}</svg>`;
const txt=(x,y,s)=>`<text x="${x}" y="${y}" font-size="13" fill="#39246b" text-anchor="middle">${s}</text>`;
const visual=(p,v,e,body)=>({...Q(p,v,e),diagram:svg(body)});
const dots=(n)=>Array.from({length:n},(_,i)=>`<circle cx="${20+i%10*22}" cy="${25+Math.floor(i/10)*30}" r="7" fill="#7353ba"/>`).join('');
const bar=(n,k)=>Array.from({length:n},(_,i)=>`<rect x="${10+i*220/n}" y="35" width="${220/n}" height="40" fill="${i<k?'#93bdf4':'white'}" stroke="#39246b"/>`).join('');
const rect=(a,b)=>`<rect x="45" y="20" width="150" height="75" fill="#e2ecff" stroke="#39246b" stroke-width="2"/>${txt(120,15,a+' cm')}${txt(215,60,b+' cm')}`;
const tri=(a,b,c)=>`<path d="M35 95 L195 95 L35 15 Z" fill="#e2ecff" stroke="#39246b" stroke-width="2"/><path d="M35 82 H48 V95" fill="none" stroke="#39246b"/>${txt(115,112,a)}${txt(17,55,b)}${txt(130,45,c)}`;
function extra(g,s,min,fn){add(g,s,min,fn)}
// Correct year indices: Year 1=2, Year 7=8, Year 8=9.
const limits={'Integers':{'Addition':8,'Subtraction':8,'Multiplication':9,'Division':9},'Fractions':{'Multiplication':8,'Division':8},'Decimals':{'Multiplication':8,'Division':8},'Algebra':{'Linear equations':8,'Substitution':8,'Expanding: coefficient':9,'Factorising: common factor':9},'Statistics':{'Mean':8,'Median':8,'Mode':8,'Range':8},'Pythagoras':{'Hypotenuse':9,'Missing leg':9},'Trigonometry':{'Sine ratio':10,'Cosine ratio':10,'Tangent ratio':10},'Linear Relationships':{'Gradient':10,'Intercepts':9},'Quadratics':{'Positive roots':9},'Probability':{'Simple probability':8,'Complementary events':9},'Area':{'Circles':9},'Ratio and Rates':{'Sharing':9,'Unit rates':9},'Financial Maths':{'Simple interest':10}};
for(const [g,ss] of Object.entries(limits))for(const s of catalog[g])if(ss[s.name]!=null)s.min=ss[s.name];
extra('Number','Picture counting',0,({a})=>visual('Determine the number of dots shown.',a,'Count each dot once.',dots(a)));
extra('Number','Before and after',1,({a,l})=>Q(`Identify the whole number immediately ${l%2?'after':'before'} ${a}.`,a+(l%2?1:-1),'Count one step.'));
extra('Number','Missing number line',1,({a,k})=>visual('Determine the missing number.',a+2*k,'Equal steps.',`<path d="M20 60 H220" stroke="#39246b"/>`+Array.from({length:5},(_,i)=>`<path d="M${20+50*i} 54 v12" stroke="#39246b"/>${txt(20+50*i,85,i===2?'?':a+i*k)}`).join('')));
extra('Fractions','Shaded fractions',2,({y,k,x})=>{let d=y===2?2:y===3?[2,4,8][k%3]:k;let n=1+x%(d-1);return visual('Express the shaded portion as a fraction (a/b).',`${n}/${d}`,'Shaded parts divided by total parts.',bar(d,n))});
extra('Multiplication','Arrays',3,({k,x})=>{let a=2+k%5,b=2+x%5;return visual('Determine the number of dots in the array.',a*b,'Rows times columns.',Array.from({length:a*b},(_,i)=>`<circle cx="${35+i%b*28}" cy="${12+Math.floor(i/b)*18}" r="6" fill="#7353ba"/>`).join(''))});
extra('Geometry','Identify polygon sides',1,({k})=>{let n=3+k%5;return visual('Determine the number of sides of the shape.',n,'Count the edges.',`<polygon points="${Array.from({length:n},(_,i)=>`${120+48*Math.cos(i*2*Math.PI/n)},${60+48*Math.sin(i*2*Math.PI/n)}`).join(' ')}" fill="#e2ecff" stroke="#39246b" stroke-width="2"/>`)});
extra('Measurement','Analogue clocks',2,({x,y,l})=>{let h=1+x%12,m=y<4?0:[0,15,30,45][l%4];return visual('Identify the hour shown on the clock (1–12).',h,'Read the short hand.',`<circle cx="120" cy="60" r="53" fill="white" stroke="#39246b"/>`+Array.from({length:12},(_,i)=>txt(120+42*Math.sin(i*Math.PI/6),64-42*Math.cos(i*Math.PI/6),i||12)).join('')+`<path d="M120 60 l${28*Math.sin((h+m/60)*Math.PI/6)} ${-28*Math.cos((h+m/60)*Math.PI/6)}" stroke="#39246b" stroke-width="5"/><path d="M120 60 l${39*Math.sin(m*Math.PI/30)} ${-39*Math.cos(m*Math.PI/30)}" stroke="#7353ba" stroke-width="3"/>`)});
extra('Area','Diagram rectangles',4,({k,x})=>visual('Calculate the area in cm².',k*x,'Length times width.',rect(k,x)));
extra('Perimeter','Diagram rectangles',4,({k,x})=>visual('Calculate the perimeter in cm.',2*(k+x),'Add the sides.',rect(k,x)));
extra('Pythagoras','Diagram missing side',9,({k,l})=>l%2?visual('Calculate the length of the hypotenuse.',5*k,'Pythagoras theorem.',tri(3*k,4*k,'?')):visual('Calculate the length of the missing perpendicular side.',4*k,'Pythagoras theorem.',tri(3*k,'?',5*k)));
extra('Statistics','Picture graph',1,({k,x})=>{let a=1+k%5,b=1+x%5;return visual('Calculate the difference between the numbers of circles and squares.',Math.abs(a-b),'Compare the counts.',txt(28,28,'Circles')+txt(28,75,'Squares')+Array.from({length:a},(_,i)=>`<circle cx="${65+i*25}" cy="24" r="8" fill="#7353ba"/>`).join('')+Array.from({length:b},(_,i)=>`<rect x="${57+i*25}" y="63" width="16" height="16" fill="#659bda"/>`).join(''))});
extra('Statistics','Bar graph totals',4,({k,x})=>{let a=2+k%8,b=2+x%8;return visual('Calculate the total number of items.',a+b,'Add both frequencies.',`<path d="M40 10 V100 H220" fill="none" stroke="#39246b"/>`+Array.from({length:11},(_,i)=>txt(25,104-i*9,i)).join('')+`<rect x="65" y="${100-a*9}" width="45" height="${a*9}" fill="#7353ba"/><rect x="145" y="${100-b*9}" width="45" height="${b*9}" fill="#659bda"/>${txt(87,115,'A')}${txt(167,115,'B')}`)});
extra('Number','Rational or irrational',9,({x,l})=>Q(`Determine whether ${l%2?'√'+(x*x+1):x+'/7'} is rational. Enter 1 for rational or 0 for irrational.`,l%2?0:1,'A rational number is a ratio of integers.'));
extra('Number','Scientific notation',10,({k,x})=>Q(`Evaluate ${k} × 10^${1+x%5} and express the result as an ordinary number.`,k*10**(1+x%5),'Multiply by the power of ten.'));
extra('Percentages','Percentage increase',9,({k,x})=>Q(`Increase ${100*x} by ${k}%.`,x*(100+k),'Multiply by the increase factor.'));
extra('Algebra','Three-operation equations',9,({k,x,b,l})=>Q(`Solve for x: ${k}(x + ${b}) − ${l} = ${k*(x+b)-l}.`,x,'Reverse the operations.'));
extra('Algebra','Variables on both sides',10,({k,x,b})=>Q(`Solve for x: ${k+1}x + ${b} = ${k}x + ${b+x}.`,x,'Collect variable terms.'));
extra('Linear Relationships','Midpoint x-coordinate',10,({a,b})=>Q(`Determine the x-coordinate of the midpoint of (${a}, 2) and (${b}, 8).`,(a+b)/2,'Average the x-coordinates.'));
extra('Quadratics','Two roots: negative root',9,({x})=>Q(`Determine the negative solution of x² = ${x*x}.`,-x,'Take the negative square root.'));
extra('Algebra','Simultaneous equations',11,({x,k})=>Q(`Solve the simultaneous equations x + y = ${x+k} and x − y = ${x-k}. Determine the value of x.`,x,'Add the equations.'));
extra('Financial Maths','Compound interest',11,({k,x})=>Q(`An investment of $${1000*x} earns ${k}% compound interest annually for two years. Calculate the final balance in dollars, rounded to two decimal places.`,Number((1000*x*(1+k/100)**2).toFixed(2)),'Apply the growth factor twice.'));
extra('Probability','Two independent events',9,({k,x})=>Q(`A fair coin is tossed twice. Determine the probability of ${x%2?'two heads':'exactly one head'} (fraction or decimal).`,x%2?'1/4':'1/2','List HH, HT, TH, TT.'));
// Keep early-year numbers bounded and select templates by actual year.
const oldGenerate=generateTopic;
generateTopic=function(y,l,g,s,r){const n=(a,b)=>a+Math.floor(r()*(b-a+1));if(g==='Mixed')g=available(y)[n(0,available(y).length-1)];const list=skills(y,g);const entry=list.find(z=>z.name===s)||list[n(0,list.length-1)];let max=y===0?5:y===1?Math.min(20,l*2):y===2?Math.min(20,l*2):y===3?Math.min(99,l*9):Math.min(150,10+y*3+l*5);let k=n(2,Math.min(y<4?5:12,l+2)),x=n(1,Math.min(y<4?5:30,l*2+2));return entry.fn({a:n(1,max),b:n(1,max),k,x,y,l})};
// More age-appropriate early practice and avoid oversized picture collections.
for(const s of catalog.Number){if(s.name==='Counting'||s.name==='Picture counting')s.fn=({a,y})=>{let v=Math.min(a,y===0?5:20);return visual('Determine the number of dots shown.',v,'Count each dot.',dots(v))};if(s.name==='Missing number line')s.min=3}
for(const s of catalog.Patterns)if(s.name==='Missing term')s.min=3;
extra('Patterns','Repeating shapes',0,({x})=>{let n=3+x%4;return visual('Identify the next shape. Enter 1 for a circle or 2 for a square.',n%2?2:1,'Repeat circle, square.',Array.from({length:n},(_,i)=>i%2?`<rect x="${12+i*29}" y="40" width="20" height="20" fill="#659bda"/>`:`<circle cx="${22+i*29}" cy="50" r="10" fill="#7353ba"/>`).join('')+txt(22+n*29,55,'?'))});
for(const s of catalog.Number)if(s.name==='Scientific notation')s.fn=({k,x})=>{let a=1+k%9;return Q(`Evaluate ${a} × 10^${1+x%5} and express the result as an ordinary number.`,a*10**(1+x%5),'Multiply by the power of ten.')};
// V2.2: tiered arithmetic, with inverse and application formats.
const previousGenerate=generateTopic;
generateTopic=function(y,l,g,s,r=Math.random){
 const n=(a,b)=>a+Math.floor(r()*(b-a+1));
 if(g==='Mixed'){const gs=available(y);g=gs[n(0,gs.length-1)]}
 const ss=skills(y,g);if(!ss.some(z=>z.name===s))s=ss[n(0,ss.length-1)].name;
 if(['Addition','Subtraction','Multiplication','Division'].includes(g)&&s!=='Arrays'&&s!=='Remainders'){
 const cap=y<=1?10:y===2?20:y===3?100:y===4?1000:10000;
 const m=Math.max(2,Math.floor(cap*(l+1)/11));
 let a=n(1,Math.max(1,Math.floor(m/2))),b=n(1,Math.max(1,Math.ceil(m/2)));
 if(g==='Multiplication'||g==='Division'){a=n(2,Math.min(y<=3?5:12,2+l));b=n(1,Math.min(y<=4?10:50,2+l*(y<=4?1:3)))}
 let u=a,v=b,z=a+b,op='+';
 if(g==='Subtraction'){u=a+b;z=a;op='−'}
 if(g==='Multiplication'){z=a*b;op='×'}
 if(g==='Division'){u=a*b;v=a;z=b;op='÷'}
 const e=`${u} ${op} ${v} = ${z}.`;
 if(s==='Missing number')return l<=3?Q(`? ${op} ${v} = ${z}`,u,e):l<=6?Q(`${u} ${op} ? = ${z}`,v,e):Q(`${z} = ${l%2?'? '+op+' '+v:u+' '+op+' ?'}`,l%2?u:v,e);
 if(l>=9&&y>=2){const c=n(1,Math.min(10,l));return Q(`(${u} ${op} ${v}) + ${c} = ?`,z+c,e+` Then add ${c}.`)}
 if(l>=7){const p=g==='Addition'?`There are ${u} counters and ${v} more are added. Calculate the total number of counters.`:g==='Subtraction'?`There are ${u} counters. Remove ${v}. Calculate the number of counters remaining.`:g==='Multiplication'?`${u} groups each contain ${v} counters. Calculate the total number of counters.`:`Share ${u} counters equally among ${v} groups. Calculate the number of counters in each group.`;return Q(p,z,e)}
 return Q(`${u} ${op} ${v} = ?`,z,e);
 }
 if(g==='Statistics'&&s==='Picture graph'){
 const max=Math.min(7,2+Math.floor(l/2)),a=n(1,max),b=n(1,max),scale=y>=4&&l>=8?2:1;
 const p=l<=3?'Determine the number of circles shown.':l<=6?'Calculate the total number of circles and squares.':'Calculate the difference between the numbers of circles and squares.';
 return visual(p+(scale>1?' Each symbol represents 2 items.':''),(l<=3?a:l<=6?a+b:Math.abs(a-b))*scale,'Count the symbols and apply the key.',txt(28,28,'Circles')+txt(28,75,'Squares')+Array.from({length:a},(_,i)=>`<circle cx="${65+i*24}" cy="24" r="8" fill="#7353ba"/>`).join('')+Array.from({length:b},(_,i)=>`<rect x="${57+i*24}" y="63" width="16" height="16" fill="#659bda"/>`).join(''));
 }
 if(g==='Algebra'&&s==='Linear equations'){const x=n(1,3+l),a=n(2,2+l),b=n(1,3*l);return l<=2?Q(`x + ${b} = ${x+b}`,x,'Subtract the constant.'):l<=4?Q(`${a}x = ${a*x}`,x,'Divide by the coefficient.'):l<=7?Q(`${a}x + ${b} = ${a*x+b}`,x,'Subtract then divide.'):Q(`${a}(x + ${b}) = ${a*(x+b)}`,x,'Divide then subtract.');}
 return previousGenerate(y,l,g,s,r);
};
