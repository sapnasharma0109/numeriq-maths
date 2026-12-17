'use strict';
// Minimum year index: Kindergarten=0, Pre-primary=1, Year 1=2.
const catalog={};
function add(group,name,min,fn){(catalog[group]??=[]).push({name,min,fn})}
const superDigits={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺','(':'⁽',')':'⁾','n':'ⁿ','x':'ˣ'};
function formatMath(text){return String(text).replace(/\^([+-]?\d+|[nx]|\([+-]?\d+\))/g,(_,exp)=>[...exp].map(c=>superDigits[c]||c).join(''))}
function formalPrompt(text){
 let p=formatMath(text).trim();
 if(/^(?:Identify|Determine|Calculate|Evaluate|Express|Solve|Simplify|Convert|Round)\b/.test(p)&&p.endsWith('?')&&!p.endsWith(', ?'))p=p.slice(0,-1)+'.';
 if(/^[\d(x−+-]/.test(p)&&p.includes('=')&&/\bx\b|\dx/.test(p)&&/^[\d x²³()−+*/÷×=.-]+$/.test(p))return 'Solve for x: '+p;
 if(/^[?\d−+√(x]/.test(p)&&/^[?\d−+√(x²³⁰¹⁴⁵⁶⁷⁸⁹⁻⁺\s=.,/×÷)–-]+(?:\s*\(fraction or decimal\))?$/.test(p)){
  if(p.includes('?')&&!/=\s*\?\s*(?:\(fraction or decimal\))?$/.test(p))return 'Determine the missing number: '+p;
  if(/^x|\d+x/.test(p))return 'Solve for x: '+p;
  return 'Evaluate: '+p.replace(/\s*=\s*\?(?=\s*(?:\(fraction or decimal\))?$)/,'');
 }
 return p;
}
function Q(p,v,e){
 const reduced=/^Simplify |fraction .*simplest form/i.test(p);
 if(reduced&&String(v).includes('/')){let [a,b]=String(v).split('/').map(Number),x=Math.abs(a),y=Math.abs(b);while(y)[x,y]=[y,x%y];v=b/x===1?String(a/x):(a/x)+'/'+(b/x);}
 return {p:formalPrompt(p),v:String(v),e:formatMath(e||''),h:'',reduced};
}
function checkMathAnswer(value,q){
 if(q.financeUnit==='dollars')value=String(value).trim().replace(/^\$\s*/, '');
 if(q.financeUnit==='percent')value=String(value).trim().replace(/\s*%$/, '');
 const n=numeric(value),expected=numeric(q.v);
 if(!Number.isFinite(n)||!Number.isFinite(expected)||Math.abs(n-expected)>=1e-8)return false;
 if(!q.reduced)return true;
 if(Number.isInteger(expected))return /^[-+]?\d+$/.test(value.trim());
 const match=value.trim().match(/^([-+]?\d+)\s*\/\s*(\d+)$/);
 if(!match)return false;
 let a=Math.abs(Number(match[1])),b=Number(match[2]);if(!b)return false;
 while(b)[a,b]=[b,a%b];return a===1;
}
add('Number','Counting',0,({a})=>Q('Determine the number of dots shown: '+ '● '.repeat(a),a,`There are ${a} dots.`));
add('Number','Comparing',0,({a,b})=>Q(`Identify the greater number: ${a} or ${a+b}?`,a+b,`${a+b} is greater.`));
add('Number','Place value',2,({a,b})=>Q(`Determine the value of the tens digit in ${10*a+b%10}?`,a%10*10,`The tens digit is ${a%10}, worth ${a%10*10}.`));
add('Number','Rounding',4,({a,b})=>Q(`Round ${10*a+b%10} to the nearest ten.`,10*Math.round((10*a+b%10)/10),'Round up when the ones digit is 5 or more.'));
add('Number','Factors and multiples',5,({k,x})=>Q(`Determine the ${x}th positive multiple of ${k}.`,k*x,`${k} × ${x} = ${k*x}.`));
for(const [g,op,min,f] of [['Addition','+',1,(a,b)=>a+b],['Subtraction','−',1,(a,b)=>a-b],['Multiplication','×',3,(a,b)=>a*b],['Division','÷',4,(a,b)=>a/b]]){
 for(const missing of [false,true])add(g,missing?'Missing number':g==='Multiplication'?'Times tables':g==='Division'?'Division facts':'Calculations',min,({a,b,k,x})=>{let u=a,v=b;if(g==='Subtraction')u=a+b;if(g==='Multiplication'){u=k;v=x}if(g==='Division'){u=k*x;v=k}let z=f(u,v);return Q(`${missing?'?':u} ${op} ${v} = ${missing?z:'?'}`,missing?u:z,`${u} ${op} ${v} = ${z}.`)})}
add('Division','Remainders',5,({k,x})=>Q(`Determine the remainder when ${k*x+k-1} is divided by ${k}?`,k-1,`${k*x+k-1} = ${k} × ${x} + ${k-1}.`));
for(const [name,op,f] of [['Addition','+', (a,b)=>a-b],['Subtraction','−',(a,b)=>a+b],['Multiplication','×',(a,b)=>-a*b]])add('Integers',name,7,({a,b})=>Q(`${a} ${op} (−${b}) = ?`,f(a,b),`The result is ${f(a,b)}.`));
add('Integers','Division',8,({k,x})=>Q(`−${k*x} ÷ ${k} = ?`,-x,'A negative divided by a positive is negative.'));
add('Fractions','Fractions of quantities',3,({k,x})=>Q(`Calculate 1/${k} of ${k*x}.`,x,`${k*x} ÷ ${k} = ${x}.`));
add('Fractions','Equivalent fractions',4,({k,x})=>Q(`1/${k} = ?/${k*x}`,x,`Multiply numerator and denominator by ${x}.`));
add('Fractions','Simplifying',5,({k,x})=>Q(`Simplify ${x}/${k*x}.`,`1/${k}`,`Divide both by ${x}.`));
for(const [name,op,f] of [['Addition','+', (a,b)=>a+b],['Subtraction','−',(a,b)=>a-b],['Multiplication','×',(a,b)=>a*b],['Division','÷',(a,b)=>a/b]]){
add('Fractions',name, name==='Addition'||name==='Subtraction'?5:7,({k,x})=>{let a=x+1,b=x;return Q(`${a}/${k} ${op} ${b}/${k} = ? (fraction or decimal)`,name==='Multiplication'?`${a*b}/${k*k}`:name==='Division'?`${a}/${b}`:`${f(a,b)}/${k}`,name==='Multiplication'?'Multiply numerators and denominators.':name==='Division'?'Multiply by the reciprocal.':'Keep the common denominator and operate on numerators.')});
add('Decimals',name,5,({a,b,k,x})=>{let u=a/10,v=b/10;if(name==='Division'){u=k*x/10;v=k/10}return Q(`${u} ${op} ${v} = ?`,Number(f(u,v).toFixed(8)),`Calculate ${u} ${op} ${v}.`)})}
add('Percentages','Percentage of a quantity',6,({k,x})=>Q(`Calculate ${5*k}% of ${20*x}.`,k*x,`${5*k}/100 × ${20*x} = ${k*x}.`));
add('Percentages','Discounts',7,({k,x})=>Q(`An item priced at $${20*x} is discounted by ${5*k}%. Calculate the new price in dollars.`,20*x-k*x,`Subtract the discount of $${k*x}.`));
add('Percentages','Conversions',6,({a})=>Q(`Express ${a}% as a decimal.`,a/100,'Divide by 100.'));
add('Ratio and Rates','Sharing',7,({k,x})=>Q(`Divide ${3*k*x} in the ratio 1:2. Determine the smaller share.`,k*x,'Divide the total by 3.'));
add('Ratio and Rates','Unit rates',7,({k,x})=>Q(`${k} items cost $${k*x}. Calculate the cost of one item in dollars.`,x,`Divide by ${k}.`));
add('Algebra','Linear equations',7,({k,x,b})=>Q(`Solve for x: ${k}x + ${b} = ${k*x+b}.`,x,`Subtract ${b}, then divide by ${k}.`));
add('Algebra','Substitution',6,({k,x,b})=>Q(`Evaluate ${k}x + ${b} when x = ${x}.`,k*x+b,`Substitute ${x} for x.`));
add('Algebra','Expanding: coefficient',8,({k,x})=>Q(`Expand ${k}(${x}x + 2) and determine the coefficient of x.`,k*x,`Multiply ${k} by ${x}.`));
add('Algebra','Factorising: common factor',9,({k,x})=>Q(`Determine the highest common factor of ${k*x}x and ${k*(x+1)}.`,k,`Consecutive integers ${x} and ${x+1} are coprime.`));
add('Patterns','Missing term',0,({a,k})=>Q(`Determine the next term: ${a}, ${a+k}, ${a+2*k}, ?`,a+3*k,`Add ${k} each time.`));
add('Patterns','Nth term',8,({k,x,b})=>Q(`Determine term ${x} of the sequence with nth term ${k}n + ${b}.`,k*x+b,`Substitute n = ${x}.`));
add('Indices and Surds','Powers',7,({k})=>Q(`${k}² = ?`,k*k,`${k} × ${k}.`));
add('Indices and Surds','Square roots',8,({x})=>Q(`√${x*x} = ?`,x,`${x}² = ${x*x}.`));
add('Linear Relationships','Gradient',9,({k,x})=>Q(`Determine the gradient between (0,0) and (${x},${k*x}).`,k,'Gradient = rise ÷ run.'));
add('Linear Relationships','Intercepts',9,({k,b})=>Q(`Determine the y-intercept of y = ${k}x + ${b}.`,b,'Set x = 0.'));
add('Quadratics','Positive roots',10,({x})=>Q(`Determine the positive solution of x² = ${x*x}.`,x,'Take the positive square root.'));
add('Geometry','Shape properties',0,({k})=>{let s=[['triangle',3],['square',4],['pentagon',5],['hexagon',6]][k%4];return Q(`Determine the number of sides of a ${s[0]}.`,s[1],`A ${s[0]} has ${s[1]} sides.`)});
add('Geometry','Angles on a line',5,({a})=>{let z=20+a%140;return Q(`Calculate the missing angle on a straight line: ${z}° and ?°.`,180-z,`Subtract ${z} from 180.`)});
add('Geometry','Triangle angles',6,({k,x})=>Q(`A triangle has angles ${k+30}° and ${x+40}°. Determine the third angle.`,110-k-x,'Triangle angles sum to 180°.'));
add('Measurement','Length conversions',3,({x})=>Q(`Convert ${x} metres to centimetres.`,100*x,'Multiply by 100.'));
add('Measurement','Mass conversions',4,({x})=>Q(`Convert ${x} kilograms to grams.`,1000*x,'Multiply by 1000.'));
add('Measurement','Capacity conversions',4,({x})=>Q(`Convert ${x} litres to millilitres.`,1000*x,'Multiply by 1000.'));
add('Measurement','Time',2,({x})=>Q(`Convert ${x} hours to minutes.`,60*x,'Multiply by 60.'));
add('Perimeter','Rectangles',3,({k,x})=>Q(`Calculate the perimeter of a rectangle measuring ${k} cm by ${x} cm, in centimetres.`,2*(k+x),'Add all four sides.'));
add('Area','Rectangles',4,({k,x})=>Q(`Calculate the area of a rectangle measuring ${k} cm by ${x} cm, in square centimetres.`,k*x,'Length × width.'));
add('Area','Triangles',6,({k,x})=>Q(`Calculate the area of a triangle with base ${2*k} cm and perpendicular height ${x} cm, in cm².`,k*x,'Half × base × perpendicular height.'));
add('Area','Circles',8,({k})=>Q(`Calculate the area of a circle with radius ${k} cm. Use π = 3.14 and give the answer in cm².`,Number((3.14*k*k).toFixed(2)),'Area = πr².'));
add('Volume','Rectangular prisms',5,({k,x,b})=>Q(`Calculate the volume of a rectangular prism measuring ${k} cm by ${x} cm by ${b} cm, in cm³.`,k*x*b,'Multiply all three dimensions.'));
add('Volume','Cylinders',9,({k,x})=>Q(`Calculate the volume of a cylinder with radius ${k} cm and height ${x} cm. Use π = 3.14 and give the answer in cm³.`,Number((3.14*k*k*x).toFixed(2)),'Volume = πr²h.'));
add('Surface Area','Cubes',8,({k})=>Q(`Calculate the surface area of a cube with edges of ${k} cm, in cm².`,6*k*k,'Six equal square faces.'));
add('Pythagoras','Hypotenuse',9,({k})=>Q(`Calculate the hypotenuse of a right-angled triangle with perpendicular sides of ${3*k} and ${4*k} units.`,5*k,'Use √(a² + b²).'));
add('Pythagoras','Missing leg',9,({k})=>Q(`Calculate the remaining perpendicular side of a right-angled triangle with hypotenuse ${5*k} and one side ${3*k} units.`,4*k,'Use √(c² − a²).'));
add('Trigonometry','Sine ratio',10,({k})=>Q(`Evaluate sin θ given opposite side ${3*k} and hypotenuse ${5*k}.`,0.6,'Opposite ÷ hypotenuse.'));
add('Trigonometry','Cosine ratio',10,({k})=>Q(`Evaluate cos θ given adjacent side ${4*k} and hypotenuse ${5*k}.`,0.8,'Adjacent ÷ hypotenuse.'));
add('Trigonometry','Tangent ratio',10,({k})=>Q(`Evaluate tan θ given opposite side ${3*k} and adjacent side ${4*k}.`,0.75,'Opposite ÷ adjacent.'));
add('Statistics','Mean',5,({a,k})=>Q(`Calculate the mean of ${a}, ${a+k} and ${a+2*k}.`,a+k,'Add the values and divide by 3.'));
add('Statistics','Median',5,({a,k})=>Q(`Determine the median of ${a+2*k}, ${a} and ${a+k}.`,a+k,'Order the values and find the middle.'));
add('Statistics','Mode',4,({a,k})=>Q(`Determine the mode of ${a}, ${a+k}, ${a} and ${a+2*k}.`,a,'Determine the most frequent value.'));
add('Statistics','Range',5,({a,k})=>Q(`Calculate the range of ${a}, ${a+k} and ${a+2*k}.`,2*k,'Maximum minus minimum.'));
add('Probability','Simple probability',4,({k,x})=>Q(`A bag contains ${x} red and ${k} blue balls. Calculate the probability of selecting a red ball at random (fraction or decimal).`,`${x}/${x+k}`,'Favourable outcomes ÷ total outcomes.'));
add('Probability','Complementary events',7,({k,x})=>Q(`A bag contains ${x} red and ${k} blue balls. Determine the probability of not selecting a red ball at random.`,`${k}/${x+k}`,'Count blue balls and divide by total.'));
add('Financial Maths','Money and change',2,({y=2,l=1})=>financeQuestion(y,l,'Money and change'));
add('Financial Maths','Simple interest',9,({y=10,l=1})=>financeQuestion(y,l,'Simple interest'));
add('Word Problems','Equal groups',3,({k,x})=>Q(`${k} boxes each contain ${x} pencils. Calculate the total number of pencils.`,k*x,'Multiply boxes by pencils per box.'));
function available(y){return Object.keys(catalog).filter(g=>catalog[g].some(s=>s.min<=y))}
function skills(y,g){return (catalog[g]||[]).filter(s=>s.min<=y)}
function generateTopic(y,l,g,s,r){const n=(a,b)=>a+Math.floor(r()*(b-a+1));const groups=available(y);if(g==='Mixed')g=groups[n(0,groups.length-1)];let list=skills(y,g);let entry=list.find(z=>z.name===s)||list[n(0,list.length-1)];let max=y<2?Math.min(10,l+2):Math.min(150,4+y*2+l*3);return entry.fn({a:n(1,max),b:n(1,max),k:n(2,Math.min(12,l+2)),x:n(1,Math.min(30,l*2+2))})}
function numeric(v){v=String(v).trim().replace(/−/g,'-');if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(v))v=v.replace(/,/g,'');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(v))return NaN;let p=v.split('/').map(Number);return p.length===2?p[0]/p[1]:p[0]}
