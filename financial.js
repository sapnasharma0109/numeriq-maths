'use strict';
// Numeriq V2.5 — original Australian-dollar financial maths scenarios.
// Monetary values are generated in integer cents; only compound-interest
// calculations use floating-point growth, rounded at the end as specified.
const financeContexts=[
 {name:'Lisa',place:'stationery shop',items:'pens',item:'pen',other:'notebook',goal:'art supplies',seller:'shop assistant'},
 {name:'Mia',place:'school fair',items:'cupcakes',item:'cupcake',other:'bottle of juice',goal:'a school excursion',seller:'stallholder'},
 {name:'Noah',place:'bookshop',items:'bookmarks',item:'bookmark',other:'storybook',goal:'new books',seller:'shop assistant'},
 {name:'Ava',place:'weekend market',items:'apples',item:'apple',other:'bag of oranges',goal:'a market stall',seller:'stallholder'},
 {name:'Leo',place:'sports shop',items:'tennis balls',item:'tennis ball',other:'water bottle',goal:'sports equipment',seller:'shop assistant'},
 {name:'Zara',place:'craft shop',items:'stickers',item:'sticker',other:'paint set',goal:'a craft project',seller:'shop assistant'},
 {name:'Ravi',place:'school canteen',items:'fruit cups',item:'fruit cup',other:'sandwich',goal:'a school camp',seller:'canteen assistant'},
 {name:'Amelia',place:'garden centre',items:'seed packets',item:'seed packet',other:'plant pot',goal:'a garden project',seller:'shop assistant'},
 {name:'Oliver',place:'museum gift shop',items:'postcards',item:'postcard',other:'souvenir',goal:'a museum trip',seller:'shop assistant'},
 {name:'Isla',place:'bakery',items:'bread rolls',item:'bread roll',other:'loaf of bread',goal:'a picnic',seller:'bakery assistant'},
 {name:'Ethan',place:'toy shop',items:'toy cars',item:'toy car',other:'jigsaw puzzle',goal:'a birthday present',seller:'shop assistant'},
 {name:'Sofia',place:'beach kiosk',items:'ice creams',item:'ice cream',other:'drink',goal:'a family holiday',seller:'kiosk attendant'},
 {name:'Aria',place:'florist',items:'flowers',item:'flower',other:'small vase',goal:'a celebration',seller:'shop assistant'},
 {name:'Harrison',place:'community fete',items:'raffle tickets',item:'raffle ticket',other:'snack',goal:'a community project',seller:'stallholder'},
 {name:'Aisha',place:'pet shop',items:'dog treats',item:'dog treat',other:'pet toy',goal:'pet supplies',seller:'shop assistant'},
 {name:'Lucas',place:'school fundraiser',items:'biscuits',item:'biscuit',other:'drink',goal:'a fundraiser',seller:'volunteer'}
];
// Older learners work with more substantial purchases, travel and club budgets.
const financeSeniorContexts=[
 ['online stationery shop','calculator cases','calculator case','desk organiser','study supplies',16,35],
 ['camping store','camping lanterns','camping lantern','sleeping mat','a camping trip',28,55],
 ['bookshop','novels','novel','dictionary','a reading challenge',24,35],
 ['farmers’ market','fruit boxes','fruit box','bottle of olive oil','a weekend picnic',22,22],
 ['sports shop','training cones','training cone','sports bag','team equipment',12,45],
 ['art supply shop','sketchbooks','sketchbook','paint set','an art exhibition',18,35],
 ['school uniform shop','polo shirts','polo shirt','school hat','school uniforms',32,30],
 ['garden centre','seedling trays','seedling tray','watering can','a garden project',12,30],
 ['museum gift shop','science kits','science kit','reference book','a science project',28,30],
 ['bakery','lunch packs','lunch pack','cake','a class celebration',12,35],
 ['bike shop','bike lights','bike light','helmet','cycling equipment',24,55],
 ['electronics shop','USB drives','USB drive','phone charger','a technology project',22,35],
 ['florist','flower bouquets','flower bouquet','vase','a celebration',30,25],
 ['community fete','craft kits','craft kit','gift basket','a community project',18,35],
 ['pet shop','bags of pet treats','bag of pet treats','feeding bowl','pet supplies',12,25],
 ['school fundraiser','gift packs','gift pack','reusable shopping bag','a fundraiser',20,15]
].map((v,i)=>({...financeContexts[i],place:v[0],items:v[1],item:v[2],other:v[3],goal:v[4],seller:'shop assistant',itemMax:v[5],otherMax:v[6]}));
const financeDeck=y=>y>=8?financeSeniorContexts:financeContexts;
const financeItemCaps=[4,6,4,3,8,3,5,5,4,4,8,7,5,5,4,4];
const financeOtherCaps=[8,5,18,10,12,15,8,12,12,8,18,5,15,6,10,5];
// No locale-dependent formatting: always Australian dollars.
function fm(cents){const sign=cents<0?'−':'';const abs=Math.abs(cents);return sign+'$'+(abs%100===0?String(abs/100):(abs/100).toFixed(2))}
const centsRound=x=>Math.round(x+1e-7);
function financeAnswer(p,value,e,unit='dollars'){
 const q=Q(p,unit==='dollars'?value/100:value,e);
 q.financeUnit=unit;
 return q;
}
function financeShuffle(arr,r=Math.random){const out=[...arr];for(let i=out.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function financeQuestion(y,l,s,r=Math.random,slot=null,context=null,thinking=false){
 const n=(a,b)=>a+Math.floor(r()*(b-a+1)), band=Math.ceil(l/2);
 const deck=financeDeck(y), c=context||deck[n(0,deck.length-1)], name=c.name, slotNo=slot==null?n(0,15):slot;
 const variant=(slotNo+(thinking?1:0))%4;
 const q=(p,v,e,u)=>financeAnswer(p,v,e,u);
 const currency=' Give the answer in dollars.';
 const rounding=' Give the answer in dollars, rounded to the nearest cent. Do not round intermediate calculations.';
 if(s==='Simple interest'||s==='Compound interest'){
  const principal=10000*n(4+band,8+band*5+(y-10)*5);
  // Select plausible, fictional annual rates. Greater levels add durations,
  // half-percent rates, inverse calculations, fees and different rate periods.
  const bp=(band<=2?n(2,6)*100:n(4,14)*50);
  const yrs=band===1?n(1,l+1):band===2?n(2,3+l%2):n(2+Math.floor(band/2),3+band);
  const rate=bp/100, kind=s==='Simple interest'?'simple interest':'interest compounded annually';
  const start=name+' deposits '+fm(principal)+' into a savings account for '+c.goal+'. ';
  const I=principal*bp*yrs/10000;
  const growth=(cap,rateBp,years)=>cap*(1+rateBp/10000)**years;
  const final=s==='Simple interest'?principal+I:growth(principal,bp,yrs);
  const common='The account earns '+rate+'% '+(s==='Simple interest'?'simple interest per annum':'interest per annum, compounded annually,')+' for '+yrs+' '+(yrs===1?'year':'years')+'. ';
  const clean='No other deposits or withdrawals are made during this period. ';
  const formula=s==='Simple interest'?fm(principal)+' × '+rate+'/100 × '+yrs:fm(principal)+' × (1 + '+rate+'/100)'+formatMath('^'+yrs);
  const interestExp=s==='Simple interest'?formula+' = '+fm(centsRound(I))+'.':formula+' − '+fm(principal)+' = '+fm(centsRound(final-principal))+'.';
  if(band===1){
   return variant%2===0?q(start+common+clean+'Calculate the interest earned.'+rounding,centsRound(final-principal),interestExp):
    q(start+common+clean+'Calculate the balance at the end of the savings period.'+rounding,centsRound(final),(s==='Simple interest'?fm(principal)+' + '+fm(centsRound(I)):formula)+' = '+fm(centsRound(final))+'.');
  }
  if(band===2){
   if(variant%2===0){const expense=100*n(10,30)*5;return q(start+common+clean+'At the end of the savings period, '+name+' spends '+fm(expense)+' towards '+c.goal+'. Calculate the balance remaining.'+rounding,centsRound(final-expense),(s==='Simple interest'?fm(principal)+' + '+fm(centsRound(I)):formula)+' − '+fm(expense)+' = '+fm(centsRound(final-expense))+'.');}
   return q(start+common+clean+'Calculate how much more money will be in the account at the end than at the beginning.'+rounding,centsRound(final-principal),interestExp);
  }
  if(band===3){
   if(s==='Simple interest'&&variant%2===0)
    return q(name+' saves '+fm(principal)+' for '+c.goal+'. A bank pays simple interest for '+yrs+' years. '+name+' earns exactly '+fm(I)+' in interest. Determine the annual interest rate as a percentage.',rate, fm(I)+' ÷ ('+fm(principal)+' × '+yrs+') × 100 = '+rate+'%.','percent');
   if(s==='Simple interest')
    return q(name+' opens a savings account for '+c.goal+'. Simple interest of '+rate+'% per annum is paid for '+yrs+' years. The account earns exactly '+fm(I)+' in interest. Calculate the original deposit.'+currency,principal,fm(I)+' ÷ ('+rate+'/100 × '+yrs+') = '+fm(principal)+'.');
   if(variant%2===0)return q(name+' opens an account for '+c.goal+' earning '+rate+'% interest compounded annually. No other deposits or withdrawals are made. After '+yrs+' years, the balance is '+fm(centsRound(final))+'. Determine the initial deposit, rounded to the nearest whole dollar.',principal,fm(centsRound(final))+' ÷ (1 + '+rate+'/100)'+formatMath('^'+yrs)+' ≈ '+fm(principal)+'.');
   const firstYear=growth(principal,bp,1)-principal,lastYear=final-growth(principal,bp,yrs-1);
   return q(start+common+clean+'Determine how much more interest is earned in the final year than in the first year.'+rounding,centsRound(lastYear-firstYear),'Calculate interest in the final year and first year, then subtract: '+fm(centsRound(lastYear-firstYear))+'.');
  }
  if(band===4){
   const bp2=bp+50+n(0,3)*50,rate2=bp2/100;
   const other=s==='Simple interest'?principal+principal*bp2*yrs/10000:growth(principal,bp2,yrs);
   if(variant%2===0)
    return q(name+' is comparing two fictional savings accounts for '+c.goal+'. Each starts with '+fm(principal)+' and earns '+kind+'. Account A pays '+rate+'% per annum; Account B pays '+rate2+'% per annum. Both run for '+yrs+' years without extra transactions. Calculate the difference between their final balances.'+rounding,centsRound(other-final),'Calculate both balances using '+(s==='Simple interest'?'P(1 + rt)':'P(1 + r)ᵗ')+'. Subtract A from B without rounding intermediate values: '+fm(centsRound(other-final))+'.');
   const fee=100*n(2,12);
   return q(start+common+clean+'A single account fee of '+fm(fee)+' is deducted after all interest has been credited. Calculate the final balance after the fee.'+rounding,centsRound(final-fee),(s==='Simple interest'?fm(principal)+' + '+fm(centsRound(I)):formula)+' − '+fm(fee)+' = '+fm(centsRound(final-fee))+'.');
  }
  // Level 9–10: fixed principal with changing simple rates, or compounding
  // over multiple periods and evaluating a target / net difference.
  const yrs2=n(2,l===9?3:4),bp2=bp+n(1,3)*50,rate2=bp2/100;
  if(s==='Simple interest'){
   const interest2=principal*bp2*yrs2/10000, combined=I+interest2;
   if(variant%2===0)return q(start+'The bank pays '+rate+'% simple interest per annum for the first '+yrs+' years, then '+rate2+'% per annum for the next '+yrs2+' years. Both rates apply to the original deposit only. No other transactions occur. Calculate the total interest earned.'+rounding,centsRound(combined),fm(principal)+' × ('+rate+'/100 × '+yrs+' + '+rate2+'/100 × '+yrs2+') = '+fm(centsRound(combined))+'.');
   const spending=100*n(20,100);
   return q(start+'The account pays '+rate+'% simple interest per annum for '+yrs+' years, then '+rate2+'% for '+yrs2+' further years, always on the original deposit. After the full period, '+name+' withdraws '+fm(spending)+'. Calculate the remaining balance.'+rounding,centsRound(principal+combined-spending),fm(principal)+' + '+fm(centsRound(combined))+' − '+fm(spending)+' = '+fm(centsRound(principal+combined-spending))+'.');
  }
  const balance2=growth(final,bp2,yrs2);
  if(variant%2===0)return q(start+'Interest is compounded annually at '+rate+'% for the first '+yrs+' years, then '+rate2+'% for the next '+yrs2+' years. No other transactions occur. Calculate the final account balance.'+rounding,centsRound(balance2),formula+' × (1 + '+rate2+'/100)'+formatMath('^'+yrs2)+' = '+fm(centsRound(balance2))+'.');
  const spending=100*n(20,100);
  return q(start+'Interest is compounded annually at '+rate+'% for the first '+yrs+' years. At the end of that period, '+name+' withdraws '+fm(spending)+'. The remaining balance then earns '+rate2+'% interest compounded annually for '+yrs2+' years. Apart from that withdrawal, no other transactions occur. Calculate the final balance.'+rounding,centsRound(growth(final-spending,bp2,yrs2)),'('+formula+' − '+fm(spending)+') × (1 + '+rate2+'/100)'+formatMath('^'+yrs2)+' = '+fm(centsRound(growth(final-spending,bp2,yrs2)))+'.');
 }

 // Money and change: lower-primary tasks stay in whole dollars with small
 // amounts. Later year groups introduce decimal amounts in 5-cent increments.
 const junior=y<=3, centsAllowed=y>=5||y===4&&l>=3;
 const unit=centsAllowed?(y>=7?5:25):100;
 // prices in cents; year and level gradually increase the numerical range.
 const maxDollar=junior?(y===2?2+l:3+2*l):Math.min(60,3+y+2*l);
 const idx=financeContexts.findIndex(z=>z.name===c.name);
 const itemCap=c.itemMax||financeItemCaps[idx]||5, otherCap=c.otherMax||financeOtherCaps[idx]||10;
 const price=(cap=maxDollar,min=1)=>{const high=Math.max(1,Math.min(maxDollar,cap));return unit*n(Math.ceil(Math.min(min,high)*100/unit),Math.max(1,Math.floor(high*100/unit)))};
 const count=n(2,junior?5:Math.min(9,3+band));
 const each=junior?100*n(1,Math.max(1,Math.min(itemCap,y===2?3:5,Math.ceil(l/3)))):price(itemCap,y>=8?3:1);
 const cost=price(count*itemCap,junior?1:Math.min(count,maxDollar)), extra=junior?100*n(1,Math.min(otherCap,5,1+band)):price(otherCap,y>=8?3:1);
 const pay=(total)=>{const bills=[200,500,1000,2000,5000,10000,15000,20000,30000,50000,100000];return bills.find(v=>v>total)||Math.ceil((total+1000)/1000)*1000;};
 const changeQ=(p,total,tender)=>q(p+' Calculate the change received.'+currency,tender-total,fm(tender)+' − '+fm(total)+' = '+fm(tender-total)+'.');
 const intro='At the '+c.place+', '+name+' ';
 if(band===1){
  const tender=pay(cost);
  if(variant===0)return changeQ(name+' buys '+count+' '+c.items+' for '+fm(cost)+' altogether. '+name+' gives '+fm(tender)+' to the '+c.seller+'.',cost,tender);
  if(variant===1)return changeQ(intro+'chooses a '+c.other+' priced at '+fm(cost)+'. '+name+' pays with '+fm(tender)+'.',cost,tender);
  if(variant===2)return q(name+' saves '+fm(tender)+' to visit the '+c.place+'. '+name+' spends '+fm(cost)+' on '+c.items+'. Calculate the amount of money remaining.'+currency,tender-cost,fm(tender)+' − '+fm(cost)+' = '+fm(tender-cost)+'.');
  return q(name+' receives '+fm(cost)+' from a family member and '+fm(extra)+' as a reward for helping at home. Calculate the total amount saved.'+currency,cost+extra,fm(cost)+' + '+fm(extra)+' = '+fm(cost+extra)+'.');
 }
 if(band===2){
  const total=cost+extra,tender=pay(total);
  if(variant===0)return changeQ(intro+'buys '+count+' '+c.items+' for '+fm(cost)+' altogether and a '+c.other+' for '+fm(extra)+'. '+name+' hands over '+fm(tender)+'.',total,tender);
  if(variant===1)return q(intro+'buys '+count+' '+c.items+' costing '+fm(each)+' each. Calculate the total cost.'+currency,count*each,count+' × '+fm(each)+' = '+fm(count*each)+'.');
  if(variant===2)return q(name+' has '+fm(tender)+' in a wallet. At the '+c.place+', '+name+' spends '+fm(cost)+' on '+c.items+' and '+fm(extra)+' on a '+c.other+'. Calculate the amount remaining.'+currency,tender-total,fm(tender)+' − ('+fm(cost)+' + '+fm(extra)+') = '+fm(tender-total)+'.');
  return q(name+' saves '+fm(each)+' on each of '+count+' days for '+c.goal+'. Calculate the total amount saved.'+currency,count*each,count+' × '+fm(each)+' = '+fm(count*each)+'.');
 }
 if(band===3){
  const tender=pay(cost+extra);
  if(variant===0)return q(name+' buys a '+c.other+' at the '+c.place+'. '+name+' pays '+fm(tender)+' and receives '+fm(tender-cost)+' in change. Determine the price of the '+c.other+'.'+currency,cost,fm(tender)+' − '+fm(tender-cost)+' = '+fm(cost)+'.');
  if(variant===1)return q(name+' buys '+count+' '+c.items+' for '+fm(count*each)+' altogether. Each costs the same amount. Determine the cost of one '+c.item+'.'+currency,each,fm(count*each)+' ÷ '+count+' = '+fm(each)+'.');
  if(variant===2)return q(name+' saves '+fm(cost)+' towards a '+c.other+' costing '+fm(cost+extra)+'. Calculate the additional money required to buy it.'+currency,extra,fm(cost+extra)+' − '+fm(cost)+' = '+fm(extra)+'.');
  return q(name+' buys '+c.items+' for '+fm(cost)+' and a '+c.other+' for '+fm(extra)+'. The '+c.other+' is returned for a full refund. Calculate the net amount spent.'+currency,cost,fm(cost)+' + '+fm(extra)+' − '+fm(extra)+' = '+fm(cost)+'.');
 }
 if(band===4){
  const total=count*each+extra,tender=pay(total);
  if(variant===0)return changeQ(intro+'buys '+count+' '+c.items+' at '+fm(each)+' each and a '+c.other+' for '+fm(extra)+'. '+name+' pays '+fm(tender)+'.',total,tender);
  if(variant===1){const budget=count*each+(junior?0:Math.min(each-1,extra));return q(name+' has '+fm(budget)+' to spend on '+c.items+' priced at '+fm(each)+' each. Determine the greatest number of '+c.items+' that can be purchased.',count,'Whole-number quotient of '+fm(budget)+' ÷ '+fm(each)+' = '+count+'.','count');}
  if(variant===2){const cheaper=cost, difference=extra;return q(name+' compares two shops selling identical '+c.items+'. One shop charges '+fm(cheaper+difference)+' for a pack, while another charges '+fm(cheaper)+'. Calculate the saving from purchasing the cheaper pack.'+currency,difference,fm(cheaper+difference)+' − '+fm(cheaper)+' = '+fm(difference)+'.');}
  return q(name+' has '+fm(tender)+' for '+c.goal+'. '+name+' buys '+count+' '+c.items+' costing '+fm(each)+' each. Calculate the amount remaining after also buying a '+c.other+' for '+fm(extra)+'.'+currency,tender-total,fm(tender)+' − ('+count+' × '+fm(each)+' + '+fm(extra)+') = '+fm(tender-total)+'.');
 }
 // Level 9–10: two or more reasoning steps. Lower-primary questions stay
 // accessible; later years compare offers, split bills and reason backwards.
 const total=count*each+extra,tender=pay(total);
 if(junior){
  if(variant===0){const cash=pay(cost+extra);return q(name+' has '+fm(cash)+'. At the '+c.place+', '+name+' buys '+c.items+' for '+fm(cost)+' and a '+c.other+' for '+fm(extra)+'. A relative later gives '+name+' '+fm(each)+'. Calculate the amount of money now available.'+currency,cash-cost-extra+each,fm(cash)+' − '+fm(cost)+' − '+fm(extra)+' + '+fm(each)+' = '+fm(cash-cost-extra+each)+'.');}
  if(variant===1)return q(name+' gives the '+c.seller+' '+fm(tender)+' for '+c.items+' and a '+c.other+'. The '+c.other+' costs '+fm(extra)+', and the change received is '+fm(tender-total)+'. Determine the total price of the '+c.items+'.'+currency,count*each,fm(tender)+' − '+fm(tender-total)+' − '+fm(extra)+' = '+fm(count*each)+'.');
  if(variant===2)return q(name+' saves '+fm(each)+' on each of '+count+' days. Then '+name+' receives '+fm(extra)+' as a gift. Calculate the total amount saved.'+currency,count*each+extra,count+' × '+fm(each)+' + '+fm(extra)+' = '+fm(count*each+extra)+'.');
  return q(name+' buys '+count+' '+c.items+' at '+fm(each)+' each. '+name+' gives '+fm(tender)+' to the '+c.seller+' and then spends '+fm(extra)+' of the change on a '+c.other+'. Determine the money remaining.'+currency,tender-total,fm(tender)+' − '+count+' × '+fm(each)+' − '+fm(extra)+' = '+fm(tender-total)+'.');
 }
 if(variant===0){
  const saving=unit*n(1,Math.max(1,Math.floor(each/unit))),bundle=count*each-saving;
  return q(name+' needs '+count+' '+c.items+' for '+c.goal+'. The '+c.place+' sells them individually for '+fm(each)+' each, or as a pack of '+count+' for '+fm(bundle)+'. A delivery fee of '+fm(extra)+' applies to the pack only. Calculate the difference between the total cost of the delivered pack and the total cost of buying individually.'+currency,Math.abs(count*each-bundle-extra),'Compare '+count+' × '+fm(each)+' with '+fm(bundle)+' + '+fm(extra)+'. Difference = '+fm(Math.abs(count*each-bundle-extra))+'.');
 }
 if(variant===1)return q(intro+'buys '+count+' identical '+c.items+' and a '+c.other+' priced at '+fm(extra)+'. The '+c.seller+' receives '+fm(tender)+' and returns '+fm(tender-total)+' in change. Determine the cost of one '+c.item+'.'+currency,each,'('+fm(tender)+' − '+fm(tender-total)+' − '+fm(extra)+') ÷ '+count+' = '+fm(each)+'.');
 if(variant===2){
  // Make the shared total exactly divisible so no rounding ambiguity occurs.
  const friends=n(2,4), share=each+extra, bill=friends*share, already=each;
  return q(name+' and '+(friends-1)+' '+(friends-1===1?'friend':'friends')+' share a bill of '+fm(bill)+' equally for purchases at the '+c.place+'. '+name+' has already contributed '+fm(already)+'. Calculate the additional amount '+name+' must pay.'+currency,share-already,fm(bill)+' ÷ '+friends+' − '+fm(already)+' = '+fm(share-already)+'.');
 }
 if(y>=8&&slotNo%8===3){
  const discount=n(1,5)*5, listPrice=10000*n(1,2+band), discounted=listPrice*(100-discount)/100, cash=pay(listPrice+extra);
  return q(name+' orders equipment for '+c.goal+' from the '+c.place+'. The advertised total is '+fm(listPrice)+' before a '+discount+'% discount. A delivery fee of '+fm(extra)+' is added after the discount. '+name+' has a budget of '+fm(cash)+'. Calculate the amount remaining after paying for the order.'+currency,cash-discounted-extra,fm(cash)+' − ('+fm(listPrice)+' × '+(100-discount)+'/100 + '+fm(extra)+') = '+fm(cash-discounted-extra)+'.');
 }
 const budget=count*each+extra+(centsAllowed?unit:100), leftover=budget-extra-count*each;
 return q(name+' sets aside '+fm(budget)+' for '+c.goal+'. First, a '+c.other+' costing '+fm(extra)+' is purchased. Then '+count+' '+c.items+' are bought at '+fm(each)+' each. Determine how much of the budget remains.'+currency,leftover,fm(budget)+' − '+fm(extra)+' − '+count+' × '+fm(each)+' = '+fm(leftover)+'.');
}
// Balance all eligible subtopics and guarantee distinct story settings within
// each 12-question practice set (and each four-question ThinkIQ set).
function financialSet(y,l,s,count,r=Math.random,thinking=false){
 const availableSkills=skills(y,'Financial Maths').map(x=>x.name);
 const selected=availableSkills.includes(s)?[s]:financeShuffle(availableSkills,r);
 if(!selected.length)return [];
 let deck=financeShuffle(financeDeck(y),r),out=[],seen=new Set();
 for(let i=0;i<count;i++){
  if(i&&i%deck.length===0)deck=financeShuffle(financeDeck(y),r);
  let q=financeQuestion(y,l,selected[i%selected.length],r,i,deck[i%deck.length],thinking);
  for(let attempt=0;seen.has(q.p)&&attempt<30;attempt++)q=financeQuestion(y,l,selected[i%selected.length],r,i,deck[i%deck.length],thinking);
  seen.add(q.p);out.push(q);
 }
 return out;
}
