'use strict';
// Minimum year index: Kindergarten=0, Pre-primary=1, Year 1=2.
const catalog={};
function add(group,name,min,fn){(catalog[group]??=[]).push({name,min,fn})}
const Q=(p,v,e)=>({p,v:String(v),e,h:''});
add('Number','Counting',0,({a})=>Q('Count the dots: '+ '● '.repeat(a),a,`There are ${a} dots.`));
add('Number','Comparing',0,({a,b})=>Q(`Which is larger: ${a} or ${a+b}?`,a+b,`${a+b} is greater.`));
add('Number','Place value',2,({a,b})=>Q(`What is the value of the tens digit in ${10*a+b%10}?`,a%10*10,`The tens digit is ${a%10}, worth ${a%10*10}.`));
add('Number','Rounding',4,({a,b})=>Q(`Round ${10*a+b%10} to the nearest ten.`,10*Math.round((10*a+b%10)/10),'Round up when the ones digit is 5 or more.'));
add('Number','Factors and multiples',5,({k,x})=>Q(`Find the ${x}th positive multiple of ${k}.`,k*x,`${k} × ${x} = ${k*x}.`));
for(const [g,op,min,f] of [['Addition','+',1,(a,b)=>a+b],['Subtraction','−',1,(a,b)=>a-b],['Multiplication','×',3,(a,b)=>a*b],['Division','÷',4,(a,b)=>a/b]]){
 for(const missing of [false,true])add(g,missing?'Missing number':g==='Multiplication'?'Times tables':g==='Division'?'Division facts':'Calculations',min,({a,b,k,x})=>{let u=a,v=b;if(g==='Subtraction')u=a+b;if(g==='Multiplication'){u=k;v=x}if(g==='Division'){u=k*x;v=k}let z=f(u,v);return Q(`${missing?'?':u} ${op} ${v} = ${missing?z:'?'}`,missing?u:z,`${u} ${op} ${v} = ${z}.`)})}
add('Division','Remainders',5,({k,x})=>Q(`What is the remainder when ${k*x+k-1} is divided by ${k}?`,k-1,`${k*x+k-1} = ${k} × ${x} + ${k-1}.`));
for(const [name,op,f] of [['Addition','+', (a,b)=>a-b],['Subtraction','−',(a,b)=>a+b],['Multiplication','×',(a,b)=>-a*b]])add('Integers',name,7,({a,b})=>Q(`${a} ${op} (−${b}) = ?`,f(a,b),`The result is ${f(a,b)}.`));
add('Integers','Division',8,({k,x})=>Q(`−${k*x} ÷ ${k} = ?`,-x,'A negative divided by a positive is negative.'));
add('Fractions','Fractions of quantities',3,({k,x})=>Q(`Find 1/${k} of ${k*x}.`,x,`${k*x} ÷ ${k} = ${x}.`));
add('Fractions','Equivalent fractions',4,({k,x})=>Q(`1/${k} = ?/${k*x}`,x,`Multiply numerator and denominator by ${x}.`));
add('Fractions','Simplifying',5,({k,x})=>Q(`Simplify ${x}/${k*x}.`,`1/${k}`,`Divide both by ${x}.`));
for(const [name,op,f] of [['Addition','+', (a,b)=>a+b],['Subtraction','−',(a,b)=>a-b],['Multiplication','×',(a,b)=>a*b],['Division','÷',(a,b)=>a/b]]){
add('Fractions',name, name==='Addition'||name==='Subtraction'?5:7,({k,x})=>{let a=x+1,b=x;return Q(`${a}/${k} ${op} ${b}/${k} = ? (fraction or decimal)`,name==='Multiplication'?`${a*b}/${k*k}`:name==='Division'?`${a}/${b}`:`${f(a,b)}/${k}`,name==='Multiplication'?'Multiply numerators and denominators.':name==='Division'?'Multiply by the reciprocal.':'Keep the common denominator and operate on numerators.')});
add('Decimals',name,5,({a,b,k,x})=>{let u=a/10,v=b/10;if(name==='Division'){u=k*x/10;v=k/10}return Q(`${u} ${op} ${v} = ?`,Number(f(u,v).toFixed(8)),`Calculate ${u} ${op} ${v}.`)})}
add('Percentages','Percentage of a quantity',6,({k,x})=>Q(`Find ${5*k}% of ${20*x}.`,k*x,`${5*k}/100 × ${20*x} = ${k*x}.`));
add('Percentages','Discounts',7,({k,x})=>Q(`A $${20*x} item is discounted by ${5*k}%. New price in dollars?`,20*x-k*x,`Subtract the discount of $${k*x}.`));
add('Percentages','Conversions',6,({a})=>Q(`Write ${a}% as a decimal.`,a/100,'Divide by 100.'));
add('Ratio and Rates','Sharing',7,({k,x})=>Q(`Share ${3*k*x} in ratio 1:2. What is the smaller share?`,k*x,'Divide the total by 3.'));
add('Ratio and Rates','Unit rates',7,({k,x})=>Q(`${k} items cost $${k*x}. Cost per item?`,x,`Divide by ${k}.`));
add('Algebra','Linear equations',7,({k,x,b})=>Q(`Solve ${k}x + ${b} = ${k*x+b}.`,x,`Subtract ${b}, then divide by ${k}.`));
add('Algebra','Substitution',6,({k,x,b})=>Q(`Evaluate ${k}x + ${b} when x = ${x}.`,k*x+b,`Substitute ${x} for x.`));
add('Algebra','Expanding: coefficient',8,({k,x})=>Q(`Expand ${k}(${x}x + 2). What is the coefficient of x?`,k*x,`Multiply ${k} by ${x}.`));
add('Algebra','Factorising: common factor',9,({k,x})=>Q(`Find the highest common factor of ${k*x}x and ${k*(x+1)}.`,k,`Consecutive integers ${x} and ${x+1} are coprime.`));
add('Patterns','Missing term',0,({a,k})=>Q(`Next: ${a}, ${a+k}, ${a+2*k}, ?`,a+3*k,`Add ${k} each time.`));
add('Patterns','Nth term',8,({k,x,b})=>Q(`Find term ${x} of the sequence with nth term ${k}n + ${b}.`,k*x+b,`Substitute n = ${x}.`));
add('Indices and Surds','Powers',7,({k})=>Q(`${k}² = ?`,k*k,`${k} × ${k}.`));
add('Indices and Surds','Square roots',8,({x})=>Q(`√${x*x} = ?`,x,`${x}² = ${x*x}.`));
add('Linear Relationships','Gradient',9,({k,x})=>Q(`Find the gradient between (0,0) and (${x},${k*x}).`,k,'Gradient = rise ÷ run.'));
add('Linear Relationships','Intercepts',9,({k,b})=>Q(`Find the y-intercept of y = ${k}x + ${b}.`,b,'Set x = 0.'));
add('Quadratics','Positive roots',10,({x})=>Q(`Find the positive solution of x² = ${x*x}.`,x,'Take the positive square root.'));
add('Geometry','Shape properties',0,({k})=>{let s=[['triangle',3],['square',4],['pentagon',5],['hexagon',6]][k%4];return Q(`How many sides does a ${s[0]} have?`,s[1],`A ${s[0]} has ${s[1]} sides.`)});
add('Geometry','Angles on a line',5,({a})=>{let z=20+a%140;return Q(`Angles on a straight line: ${z}° and ?°.`,180-z,`Subtract ${z} from 180.`)});
add('Geometry','Triangle angles',6,({k,x})=>Q(`A triangle has angles ${k+30}° and ${x+40}°. Find the third angle.`,110-k-x,'Triangle angles sum to 180°.'));
add('Measurement','Length conversions',3,({x})=>Q(`${x} metres = ? centimetres`,100*x,'Multiply by 100.'));
add('Measurement','Mass conversions',4,({x})=>Q(`${x} kilograms = ? grams`,1000*x,'Multiply by 1000.'));
add('Measurement','Capacity conversions',4,({x})=>Q(`${x} litres = ? millilitres`,1000*x,'Multiply by 1000.'));
add('Measurement','Time',2,({x})=>Q(`${x} hours = ? minutes`,60*x,'Multiply by 60.'));
add('Perimeter','Rectangles',3,({k,x})=>Q(`Rectangle ${k} cm by ${x} cm. Perimeter in cm?`,2*(k+x),'Add all four sides.'));
add('Area','Rectangles',4,({k,x})=>Q(`Rectangle ${k} cm by ${x} cm. Area in cm²?`,k*x,'Length × width.'));
add('Area','Triangles',6,({k,x})=>Q(`Triangle base ${2*k} cm, height ${x} cm. Area in cm²?`,k*x,'Half × base × perpendicular height.'));
add('Area','Circles',8,({k})=>Q(`Circle radius ${k} cm. Give area in cm² using π = 3.14.`,Number((3.14*k*k).toFixed(2)),'Area = πr².'));
add('Volume','Rectangular prisms',5,({k,x,b})=>Q(`Prism ${k} × ${x} × ${b} cm. Volume in cm³?`,k*x*b,'Multiply all three dimensions.'));
add('Volume','Cylinders',9,({k,x})=>Q(`Cylinder radius ${k} cm, height ${x} cm. Volume in cm³ using π = 3.14?`,Number((3.14*k*k*x).toFixed(2)),'Volume = πr²h.'));
add('Surface Area','Cubes',8,({k})=>Q(`Cube side ${k} cm. Surface area in cm²?`,6*k*k,'Six equal square faces.'));
add('Pythagoras','Hypotenuse',9,({k})=>Q(`Right triangle legs ${3*k} and ${4*k}. Hypotenuse?`,5*k,'Use √(a² + b²).'));
add('Pythagoras','Missing leg',9,({k})=>Q(`Right triangle hypotenuse ${5*k}, one leg ${3*k}. Other leg?`,4*k,'Use √(c² − a²).'));
add('Trigonometry','Sine ratio',10,({k})=>Q(`Right triangle: opposite ${3*k}, hypotenuse ${5*k}. Find sin θ.`,0.6,'Opposite ÷ hypotenuse.'));
add('Trigonometry','Cosine ratio',10,({k})=>Q(`Right triangle: adjacent ${4*k}, hypotenuse ${5*k}. Find cos θ.`,0.8,'Adjacent ÷ hypotenuse.'));
add('Trigonometry','Tangent ratio',10,({k})=>Q(`Right triangle: opposite ${3*k}, adjacent ${4*k}. Find tan θ.`,0.75,'Opposite ÷ adjacent.'));
add('Statistics','Mean',5,({a,k})=>Q(`Mean of ${a}, ${a+k}, ${a+2*k}?`,a+k,'Add the values and divide by 3.'));
add('Statistics','Median',5,({a,k})=>Q(`Median of ${a+2*k}, ${a}, ${a+k}?`,a+k,'Order the values and find the middle.'));
add('Statistics','Mode',4,({a,k})=>Q(`Mode of ${a}, ${a+k}, ${a}, ${a+2*k}?`,a,'Find the most frequent value.'));
add('Statistics','Range',5,({a,k})=>Q(`Range of ${a}, ${a+k}, ${a+2*k}?`,2*k,'Maximum minus minimum.'));
add('Probability','Simple probability',4,({k,x})=>Q(`Bag: ${x} red and ${k} blue balls. Probability of red? (fraction or decimal)`,`${x}/${x+k}`,'Favourable outcomes ÷ total outcomes.'));
add('Probability','Complementary events',7,({k,x})=>Q(`Bag: ${x} red and ${k} blue balls. Probability of not red?`,`${k}/${x+k}`,'Count blue balls and divide by total.'));
add('Financial Maths','Money and change',2,({a,b})=>Q(`You have $${a+b} and spend $${b}. Change in dollars?`,a,'Subtract the cost.'));
add('Financial Maths','Simple interest',9,({k,x})=>Q(`Simple interest on $${100*x} at ${k}% per year for 2 years?`,2*k*x,'Principal × rate × time.'));
add('Word Problems','Equal groups',3,({k,x})=>Q(`${k} boxes each contain ${x} pencils. Total pencils?`,k*x,'Multiply boxes by pencils per box.'));
function available(y){return Object.keys(catalog).filter(g=>catalog[g].some(s=>s.min<=y))}
function skills(y,g){return (catalog[g]||[]).filter(s=>s.min<=y)}
function generateTopic(y,l,g,s,r){const n=(a,b)=>a+Math.floor(r()*(b-a+1));const groups=available(y);if(g==='Mixed')g=groups[n(0,groups.length-1)];let list=skills(y,g);let entry=list.find(z=>z.name===s)||list[n(0,list.length-1)];let max=y<2?Math.min(10,l+2):Math.min(150,4+y*2+l*3);return entry.fn({a:n(1,max),b:n(1,max),k:n(2,Math.min(12,l+2)),x:n(1,Math.min(30,l*2+2))})}
function numeric(v){v=v.trim();if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(v))return NaN;let p=v.split('/').map(Number);return p.length===2?p[0]/p[1]:p[0]}
