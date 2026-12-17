'use strict';
let ndLevel=1,ndNumber=0,ndRows=[],ndDateKey='',ndInitialised=false;
const nameSmall=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const nameTens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numberWords(n){if(n<20)return nameSmall[n];if(n<100)return nameTens[Math.floor(n/10)]+(n%10?' '+nameSmall[n%10]:'');if(n<1000)return nameSmall[Math.floor(n/100)]+' hundred'+(n%100?' and '+numberWords(n%100):'');return numberWords(Math.floor(n/1000))+' thousand'+(n%1000?(n%1000<100?' and ':' ')+numberWords(n%1000):'')}
function normalWords(s){return s.toLowerCase().replace(/[.,-]/g,' ').replace(/\band\b/g,' ').trim().replace(/\s+/g,' ')}
function isPrime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
function allFactors(n){const result=[];for(let i=1;i<=n;i++)if(n%i===0)result.push(i);return result}
function matchNumber(s,v){const a=numeric(s.replace(/(?<=\d),(?=\d{3}(?:\D|$))/g,''));return Number.isFinite(a)&&Math.abs(a-v)<1e-8}
const ndQ=(prompt,answer,kind='number',placeholder='Answer')=>({prompt,answer,kind,placeholder});
const def=(id,label,make,param=null)=>({id,label,make,param});
const vocabularyWords=def('words','Write in words',n=>ndQ('Write the number in words.',numberWords(n),'words','Write in words'));
const parity=def('parity','Odd or even',n=>ndQ('Is the number odd or even?',n%2?'odd':'even','words','Odd or even'));
const addDay=def('add','Add an amount',(n,p)=>ndQ('Add '+p+'.',n+p),[1,1000]);
const subtractDay=def('subtract','Subtract an amount',(n,p)=>ndQ('Subtract '+p+'.',n-p),[1,1000]);
const round10=def('round10','Round to nearest 10',n=>ndQ('Round to the nearest 10.',Math.round(n/10)*10));
const round100=def('round100','Round to nearest 100',n=>ndQ('Round to the nearest 100.',Math.round(n/100)*100));
const round1000=def('round1000','Round to nearest 1000',n=>ndQ('Round to the nearest 1000.',Math.round(n/1000)*1000));
const pattern=def('pattern','Continue a pattern',(n,p)=>ndQ('Complete the pattern: '+n+', __, __, __ (add '+p+' each time).',[n+p,n+2*p,n+3*p],'list','3 numbers, separated by commas'),[1,100]);
const factorQuestion=def('factors','List all positive factors',n=>ndQ('List all positive factors. Separate with commas.',allFactors(n),'set','e.g. 1, 2, 4'));
const divisible=def('divisible','Test divisibility',(n,p)=>ndQ('Is the number divisible by '+p+'?',n%p===0?'yes':'no','words','Yes or no'),[2,25]);
const multiply=def('multiply','Multiply by an amount',(n,p)=>ndQ('Multiply by '+p+'.',n*p),[2,25]);
const divide=def('divide','Divide by an amount',(n,p)=>ndQ('Divide by '+p+'. Give an exact fraction or decimal if it terminates.',n/p),[2,25]);
const tenth=def('tenth','Find one tenth',n=>ndQ('Find one tenth of the number.',n/10));
const prime=def('prime','Prime or composite',n=>ndQ('Classify the number: prime, composite or neither.',isPrime(n)?'prime':n>1?'composite':'neither','words','Prime, composite or neither'));
const digits=def('digits','Digit sum',n=>ndQ('Find the sum of its digits.',String(n).split('').reduce((a,b)=>a+Number(b),0)));
const ones=def('ones','Ones digit',n=>ndQ('What is the ones digit?',n%10));
const tens=def('tens','Value of tens digit',n=>ndQ('What is the value of the tens digit?',Math.floor(n/10)%10*10));
const hundreds=def('hundreds','Value of hundreds digit',n=>ndQ('What is the value of the hundreds digit?',Math.floor(n/100)%10*100));
const more=def('more','Number immediately after',n=>ndQ('Write the next whole number.',n+1));
const less=def('less','Number immediately before',n=>ndQ('Write the previous whole number.',n-1));
const double=def('double','Double',n=>ndQ('Double the number.',2*n));
const half=def('half','Half',n=>ndQ('Find half of the number.',n/2));
const pct=def('pct','Percentage of the number',(n,p)=>ndQ('Find '+p+'% of the number.',n*p/100),[1,100]);
const increase=def('increase','Percentage increase',(n,p)=>ndQ('Increase the number by '+p+'%.',n*(100+p)/100),[1,100]);
const decrease=def('decrease','Percentage decrease',(n,p)=>ndQ('Decrease the number by '+p+'%.',n*(100-p)/100),[1,100]);
const square=def('square','Square the number',n=>ndQ('Find the square of the number.',n*n));
const remainder=def('remainder','Remainder',(n,p)=>ndQ('What is the remainder when the number is divided by '+p+'?',n%p),[2,25]);
const fraction=def('fraction','Find a unit fraction',(n,p)=>ndQ('Find 1/'+p+' of the number. Give an exact fraction or terminating decimal.',n/p),[2,25]);
const orderOps=def('orderOps','Order of operations',(n,p)=>ndQ('Evaluate '+n+' − '+p+' × 3.',n-3*p),[2,100]);
const diffSquare=def('diffSquare','Distance to next square',n=>{const next=(Math.floor(Math.sqrt(n))+1)**2;return ndQ('How much must be added to reach the next square number strictly greater than '+n+'?',next-n)});
const hcf=def('hcf','Highest common factor',(n,p)=>{let a=n,b=p;while(b){[a,b]=[b,a%b]}return ndQ('Find the HCF of '+n+' and '+p+'.',a)},[2,200]);
const ndBanks=[
 [vocabularyWords,less,more,addDay,subtractDay,round10,parity,pattern,ones,double,tens,half,digits],
 [vocabularyWords,addDay,subtractDay,round100,parity,pattern,factorQuestion,divisible,tenth,multiply,divide,round10,hundreds,digits,prime,remainder,half,double],
 [vocabularyWords,round1000,prime,factorQuestion,pct,increase,decrease,remainder,orderOps,diffSquare,hcf,square,fraction,divisible,pattern,digits,divide,round100,tenth]
];
const ndDefaults=[
 ['words','less','more','add','subtract','round10','parity','pattern','ones','double'],
 ['words','subtract','add','round100','parity','pattern','factors','divisible','tenth','multiply'],
 ['round1000','prime','factors','pct','increase','decrease','remainder','orderOps','diffSquare','hcf']
];
const ndRanges=[[10,99],[100,999],[1000,9999]];
function ndRand(a,b,r=Math.random){return a+Math.floor(r()*(b-a+1))}
function getNdDef(id){return ndBanks[ndLevel-1].find(d=>d.id===id)}
function paramRange(d){let [min,max]=d.param||[1,1];if(ndLevel===1){max=Math.min(max, d.id==='pattern'?10:ndNumber);if(d.id==='subtract')max=Math.min(max,ndNumber)}if(ndLevel===2&&(d.id==='add'||d.id==='subtract'))max=Math.min(max,ndNumber);return [min,Math.max(min,max)]}
function paramValue(d,r=Math.random){if(!d.param)return null;const [min,max]=paramRange(d);if(['pct','increase','decrease'].includes(d.id)){const values=[5,10,12,15,20,25,30,35,40,50,60,75];return values[ndRand(0,values.length-1,r)]}if(d.id==='divisible')return [2,3,4,5,6,9,10,11][ndRand(0,7,r)];if(d.id==='add'||d.id==='subtract'){const lo=ndLevel===1?1:10,hi=Math.min(max,ndLevel===1?15:ndLevel===2?150:800);return ndRand(Math.min(lo,hi),hi,r)}return ndRand(min,Math.min(max,d.id==='pattern'?ndLevel*10:max),r)}
function newNdRow(id,r=Math.random){const d=getNdDef(id);return {id,param:paramValue(d,r),value:'',status:''}}
function freshDay(){ndDateKey=dateKey();const r=rng(hash(ndDateKey+':numberday:'+ndLevel));const [min,max]=ndRanges[ndLevel-1];ndNumber=ndRand(min,max,r);ndRows=ndDefaults[ndLevel-1].map(id=>newNdRow(id,r));renderND()}
function ndInfo(){const d=new Date();return d.toLocaleDateString('en-AU',{day:'numeric',month:'long',year:'numeric'})+' · Level '+ndLevel}
function markNd(row,q){const val=row.value.trim();if(!val)return '';let ok=false;if(q.kind==='words')ok=normalWords(val)===normalWords(q.answer);else if(q.kind==='list'||q.kind==='set'){let parts=val.split(/[,;\s]+/).filter(Boolean).map(Number);let expected=[...q.answer];if(q.kind==='set'){parts.sort((a,b)=>a-b);expected.sort((a,b)=>a-b)}ok=parts.length===expected.length&&parts.every((n,i)=>Number.isFinite(n)&&n===expected[i])}else ok=matchNumber(val,q.answer);return ok?'Correct!':'Try again'}
function renderND(){
 $('dayNumber').value=ndNumber;$('ndBigNumber').textContent=ndNumber;$('ndDate').textContent=ndInfo();$('ndFeedback').textContent='';const nav=$('numberLevels');nav.replaceChildren();['Foundation','Developing','Challenge'].forEach((label,i)=>{const b=makeEl('button',i+1===ndLevel?'selected':'','Level '+(i+1)+' · '+label);b.type='button';b.setAttribute('aria-pressed',String(i+1===ndLevel));b.onclick=()=>{ndLevel=i+1;freshDay()};nav.append(b)});
 const root=$('numberRows');root.replaceChildren();ndRows.forEach((row,i)=>{
 const d=getNdDef(row.id),q=d.make(ndNumber,row.param),el=makeEl('div','nd-row'),num=makeEl('span','nd-row-number',i+1),quest=makeEl('div','nd-question'),label=makeEl('label','nd-prompt',q.prompt);label.htmlFor='ndAns'+i;quest.append(label);
 const edit=makeEl('div','nd-edit no-print'),select=makeEl('select');select.setAttribute('aria-label','Change question '+(i+1));for(const item of ndBanks[ndLevel-1])select.add(new Option(item.label,item.id));select.value=row.id;select.onchange=()=>{ndRows[i]=newNdRow(select.value);renderND()};edit.append(select);
 if(d.param){const p=makeEl('input');p.type='number';p.step='1';const [min,max]=paramRange(d);p.min=min;p.max=max;p.value=row.param;p.setAttribute('aria-label','Extra number for question '+(i+1));p.title='Extra number';p.onchange=()=>{if(p.checkValidity()&&p.value!==''){row.param=Number(p.value);row.value='';row.status='';renderND()}else{p.value=row.param}};edit.append(p)}
 const change=makeEl('button','secondary','↻');change.type='button';change.title='Change question';change.setAttribute('aria-label','Randomise question '+(i+1));change.onclick=()=>{const bank=ndBanks[ndLevel-1].filter(z=>z.id!==row.id);const id=bank[ndRand(0,bank.length-1)].id;ndRows[i]=newNdRow(id);renderND()};edit.append(change);quest.append(edit);
 const answers=makeEl('div','nd-answer-area'),input=makeEl('input','nd-answer');input.id='ndAns'+i;input.placeholder=q.placeholder;input.autocomplete='off';input.value=row.value;const status=makeEl('div','nd-status',row.status);status.setAttribute('aria-live','polite');const line=makeEl('div','print-answer');if(['set','list','words'].includes(q.kind))line.className+=' print-answer-long';input.oninput=()=>{row.value=input.value;row.status='';status.textContent='';el.classList.remove('nd-right','nd-wrong');$('ndFeedback').textContent=''};answers.append(input,status,line);el.classList.toggle('nd-right',row.status==='Correct!');el.classList.toggle('nd-wrong',row.status==='Try again');el.append(num,quest,answers);root.append(el)
 });
}
function setupNumberDay(){
 $('applyNumber').onclick=()=>{const el=$('dayNumber'),n=Number(el.value);if(!Number.isInteger(n)||n<1||n>9999){$('ndFeedback').textContent='Enter a whole number from 1 to 9999.';el.focus();return}ndNumber=n;ndRows.forEach(row=>{const d=getNdDef(row.id);if(d.param){const [min,max]=paramRange(d);row.param=Math.max(min,Math.min(max,row.param))}row.value='';row.status=''});renderND()};
 $('dayNumber').onkeydown=e=>{if(e.key==='Enter')$('applyNumber').click()};
 $('randomNumber').onclick=()=>{const [min,max]=ndRanges[ndLevel-1];let n=ndRand(min,max);while(n===ndNumber)n=ndRand(min,max);$('dayNumber').value=n;$('applyNumber').click()};
 $('dailyNumber').onclick=freshDay;
 $('randomQuestions').onclick=()=>{const pool=[...ndBanks[ndLevel-1]];ndRows=Array.from({length:10},()=>newNdRow(pool.splice(ndRand(0,pool.length-1),1)[0].id));renderND()};
 $('clearNumberAnswers').onclick=()=>{ndRows.forEach(row=>{row.value='';row.status=''});renderND()};
 $('numberForm').onsubmit=e=>{e.preventDefault();ndRows.forEach(row=>row.status=markNd(row,getNdDef(row.id).make(ndNumber,row.param)));renderND();const c=ndRows.filter(r=>r.status==='Correct!').length;$('ndFeedback').textContent=c+'/10 correct. '+(c===10?'🎉 Well done!':'Keep going — check again anytime.');if(c===10)award('Number of the Day Level '+ndLevel,'🌟')};
 $('printNumber').onclick=()=>window.print();
}
function initNumberDay(){if(!ndInitialised||ndDateKey!==dateKey()){ndInitialised=true;freshDay()}else renderND()}
